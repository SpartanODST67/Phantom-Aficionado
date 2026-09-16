import { Pool, QueryResult } from "pg";
import { Post, SurveyQuestion, Topic } from "../types";
import {
  Posts,
  SurveyAnswers,
  SurveyQuestionHighlights,
  SurveyQuestions,
  Topics,
  TopicsWithPostGroup,
  Users,
} from "./tables";
import { clamp } from "../math";

export const dbPool = new Pool({
  ssl: {
    rejectUnauthorized: false,
  },
});

export async function getTopicList(
  searchString: string | null,
  limit = 10,
): Promise<Topic[]> {
  let query =
    'SELECT t.id, t.title, t.create_time, t.creator_id, COUNT(p.id)::integer as "posts", MAX(p.create_time) as "last_post" FROM topics t LEFT JOIN posts p ON t.id = p.topic_id';
  if (searchString) query += " WHERE t.title ILIKE '%' || $1 || '%'";
  query += ` GROUP BY t.id ORDER BY posts DESC, last_post DESC, t.create_time DESC LIMIT ${searchString ? "$2" : "$1"}`;

  const res = await dbPool.query<TopicsWithPostGroup>(
    query,
    searchString ? [searchString, limit] : [limit],
  );

  return topicDataToTopic(res.rows);
}

export async function getTopic(topicId: number): Promise<Topic | null> {
  const res = await dbPool.query<TopicsWithPostGroup>(
    'SELECT t.id, t.title, t.create_time, t.creator_id, COUNT(p.id)::integer as "posts", MAX(p.create_time) as "last_post" FROM topics t LEFT JOIN posts p ON t.id = p.topic_id WHERE t.id = $1 GROUP BY t.id LIMIT 1',
    [topicId],
  );
  if (res.rows.length === 0) return null;

  const [foundTopic] = res.rows;
  const [topic] = await topicDataToTopic([foundTopic]);
  return topic;
}

async function topicDataToTopic(
  topicData: TopicsWithPostGroup[],
): Promise<Topic[]> {
  const creatorMap = await getDataCreators("creator_id", topicData);

  const res = topicData.map((td) => ({
    title: td.title,
    topicId: td.id,
    creator: td.creator_id
      ? (creatorMap.get(td.id)?.username ?? "anonymous")
      : "anonymous",
    posts: td.posts,
    lastPostDate: td.last_post?.toLocaleDateString() ?? "None",
  }));

  return res;
}

export async function createTopic(
  title: string,
  creatorId?: number,
): Promise<number | null> {
  const res = await dbPool.query<Partial<Topics>>(
    "INSERT INTO topics(title, creator_id) VALUES ($1, $2) RETURNING id",
    [title, creatorId ?? null],
  );

  return res.rows[0]?.id ?? null;
}

export async function getPosts(
  topicId: number,
  offset = 0,
  limit = 10,
): Promise<Post[]> {
  const res = await dbPool.query<Posts>(
    "SELECT * FROM posts WHERE topic_id = $1 ORDER BY create_time ASC LIMIT $2 OFFSET $3",
    [topicId, limit, offset],
  );

  return postDataToPost(res.rows);
}

async function postDataToPost(postData: Posts[]): Promise<Post[]> {
  const posters = await getDataCreators("poster_id", postData);

  return postData.map((pd) => ({
    poster: pd.poster_id
      ? (posters.get(pd.id)?.username ?? "anonymous")
      : "anonymous",
    content: pd.content,
    postDate: new Date(pd.create_time).toLocaleDateString(),
  }));
}

export async function createPost(
  topicId: number,
  content: string,
  posterId?: number,
): Promise<QueryResult<Posts>> {
  const res = await dbPool.query<Posts>(
    "INSERT INTO posts(topic_id, content, poster_id) VALUES($1, $2, $3) RETURNING *",
    [topicId, content, posterId ?? null],
  );

  return res;
}

export async function createUserWithCognito(
  username: string,
  cognitoSub: string,
): Promise<QueryResult<Users>> {
  const res = await dbPool.query<Users>(
    "INSERT INTO users(username, cognito_sub) VALUES ($1, $2) RETURNING *",
    [username, cognitoSub],
  );

  return res;
}

export async function getUserByCognitoSub(cognitoSub: string): Promise<Users> {
  const res = await dbPool.query<Users>(
    "SELECT * FROM users WHERE cognito_sub = $1",
    [cognitoSub],
  );

  return res.rows[0];
}

export async function getUsersByIds(userIds: number[]): Promise<Users[]> {
  const { rows: users } = await dbPool.query<Users>(
    "SELECT * FROM users WHERE id = ANY($1)",
    [userIds],
  );

  return users;
}

export async function getSurveyQuestion(): Promise<SurveyQuestion | null> {
  const { rows } = await dbPool.query<SurveyQuestions>(
    "SELECT * FROM survey_questions ORDER BY create_time DESC LIMIT 1",
  );
  const [question] = rows;
  if (!question) return null;

  const highlightedWords = await getSurveyQuestionHighlights(question.id);
  const { totalAnswers, yesCount, noCount } = await getSurveyResponseCounts(
    question.id,
  );

  return {
    questionId: question.id,
    question: question.question,
    highlightedWords,
    totalAnswers,
    yesCount,
    noCount,
  };
}

export async function getSurveyQuestionHighlights(
  question_id: number,
): Promise<string[]> {
  const { rows } = await dbPool.query<SurveyQuestionHighlights>(
    "SELECT * FROM survey_question_highlights WHERE question_id = $1",
    [question_id],
  );

  return rows.map((r) => r.word);
}

export async function getSurveyResponseCounts(question_id: number) {
  const { rows } = await dbPool.query<{
    totalAnswers: number;
    yesCount: number;
    noCount: number;
  }>(
    'SELECT COUNT(*)::integer AS "totalAnswers", (COUNT(*) FILTER (WHERE response = true))::integer AS "yesCount", (COUNT(*) FILTER (WHERE response = false))::integer AS "noCount" FROM survey_answers WHERE question_id = $1',
    [question_id],
  );

  return rows[0];
}

export async function answerSurveyQuestion(
  question_id: number,
  response: boolean,
  comment: string | null = null,
  submitter_id: number | null = null,
): Promise<SurveyAnswers> {
  if (comment?.length === 0) comment = null;

  const { rows } = await dbPool.query<SurveyAnswers>(
    "INSERT INTO survey_answers(question_id, submitter_id, comment, response) VALUES ($1, $2, $3, $4) RETURNING *",
    [question_id, submitter_id, comment, response],
  );

  return rows[0];
}

export async function getLatestSurveyComments(questionId: number, limit = 10) {
  const { rows } = await dbPool.query<{
    id: number;
    comment: string;
    submitter_id: number | null;
  }>(
    "SELECT comment, submitter_id FROM survey_answers WHERE comment IS NOT NULL AND question_id = $1 ORDER BY create_time DESC LIMIT $2",
    [questionId, limit],
  );

  const commentCreators = await getDataCreators("submitter_id", rows);
  return rows.map((r) => ({
    poster: r.submitter_id
      ? (commentCreators.get(r.id)?.username ?? "Anon")
      : "Anon",
    comment: r.comment,
  }));
}

export async function getDataCreators<
  K extends string,
  T extends { id: number } & Record<K, number | null>,
>(creatorKey: K, data: T[]): Promise<Map<number, Users | undefined>> {
  const cIds = new Set(
    data.map((d) => d[creatorKey]).filter((id) => id !== null),
  );
  const creators = await getUsersByIds([...cIds]);
  const creatorMap = new Map(creators.map((c) => [c.id, c]));

  return new Map(
    data
      .filter((d) => d[creatorKey] !== null)
      .map((d) => [d.id, creatorMap.get(d[creatorKey]!)]),
  );
}

export async function getTopicPageNumber(
  topicId: number,
  postsPerPage = 10,
): Promise<number> {
  if (postsPerPage <= 0)
    throw new Error("Cannot have 0 or less posts per page");

  postsPerPage = clamp(1, postsPerPage, 100);

  const { rows } = await dbPool.query<{ page_count: number }>(
    'SELECT CEIL(COUNT(*)::integer / $1) as "page_count" FROM posts GROUP BY posts.topic_id HAVING posts.topic_id = $2',
    [postsPerPage, topicId],
  );

  return rows[0]?.page_count ?? 0;
}
