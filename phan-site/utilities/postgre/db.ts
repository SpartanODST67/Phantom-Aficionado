import { Pool } from "pg";
import { Post, Topic } from "../types";
import { Posts, Topics, Users } from "./tables";

export const dbPool = new Pool({
  ssl: {
    rejectUnauthorized: false,
  },
});

export async function getTopicList(
  searchString: string | null,
): Promise<Topic[]> {
  console.log(searchString);

  let query = "SELECT * FROM topics";
  if (searchString) query += " WHERE title ILIKE '%' || $1 || '%'";
  query += " ORDER BY create_time LIMIT 10";

  let res = await dbPool.query<Topics>(
    query,
    searchString ? [searchString] : undefined,
  );

  return topicDataToTopic(res.rows);
}

export async function getTopic(topicId: number): Promise<Topic | null> {
  const res = await dbPool.query("SELECT * FROM topics WHERE id = $1 LIMIT 1", [
    topicId,
  ]);
  if (res.rows.length === 0) return null;

  const [foundTopic] = res.rows;
  const [topic] = await topicDataToTopic([foundTopic]);
  return topic;
}

async function topicDataToTopic(topicData: Topics[]): Promise<Topic[]> {
  const creatorMap = await getTopicCreators(topicData);

  const res = topicData.map((td) => ({
    title: td.title,
    topicId: td.id,
    creator: td.creator_id
      ? (creatorMap.get(td.id)?.username ?? "anonymous")
      : "anonymous",
    posts: 0,
    lastPostDate: new Date(td.create_time).toLocaleDateString(),
  }));

  return res;
}

export async function getTopicCreators(topics: Topics[]) {
  const cIds = new Set(
    topics.map((t) => t.creator_id).filter((id) => id !== null),
  );
  const creators = await getUsersByIds([...cIds]);
  const creatorMap = new Map(creators.map((c) => [c.id, c]));

  return new Map(
    topics
      .filter((t) => t.creator_id !== null)
      .map((t) => [t.id, creatorMap.get(t.creator_id!)]),
  );
}

export async function createTopic(title: string, creatorId?: number) {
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
    "SELECT * FROM posts WHERE topic_id = $1 ORDER BY create_time LIMIT $2 OFFSET $3",
    [topicId, limit, offset],
  );

  return postDataToPost(res.rows);
}

async function postDataToPost(postData: Posts[]): Promise<Post[]> {
  const posters = await getPostCreators(postData);

  return postData.map((pd) => ({
    poster: pd.poster_id
      ? (posters.get(pd.id)?.username ?? "anonymous")
      : "anonymous",
    content: pd.content,
    postDate: new Date(pd.create_time).toLocaleDateString(),
  }));
}

export async function getPostCreators(posts: Posts[]) {
  const cIds = new Set(
    posts.map((p) => p.poster_id).filter((id) => id !== null),
  );
  const creators = await getUsersByIds([...cIds]);
  const creatorMap = new Map(creators.map((c) => [c.id, c]));

  return new Map(
    posts
      .filter((p) => p.poster_id !== null)
      .map((p) => [p.id, creatorMap.get(p.poster_id!)]),
  );
}

export async function createPost(
  topicId: number,
  content: string,
  posterId?: number,
) {
  const res = await dbPool.query<Posts>(
    "INSERT INTO posts(topic_id, content, poster_id) VALUES($1, $2, $3) RETURNING *",
    [topicId, content, posterId ?? null],
  );

  return res;
}

export async function createUserWithCognito(
  username: string,
  cognitoSub: string,
) {
  const res = await dbPool.query<Users>(
    "INSERT INTO users(username, cognito_sub) VALUES ($1, $2) RETURNING *",
    [username, cognitoSub],
  );

  return res;
}

export async function getUserByCognitoSub(cognitoSub: string) {
  const res = await dbPool.query<Users>(
    "SELECT * FROM users WHERE cognito_sub = $1",
    [cognitoSub],
  );

  return res.rows[0];
}

export async function getUsersByIds(userIds: number[]) {
  const { rows: users } = await dbPool.query<Users>(
    "SELECT * FROM users WHERE id = ANY($1)",
    [userIds],
  );

  return users;
}
