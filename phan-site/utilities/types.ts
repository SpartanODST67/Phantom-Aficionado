import z from "zod";

export const SurveyQuestionValidation = z.object({
  questionId: z.number(),
  question: z.string(),
  highlightedWords: z.string().array(),
  yesCount: z.number(),
  noCount: z.number(),
  totalAnswers: z.number(),
});
export type SurveyQuestion = z.infer<typeof SurveyQuestionValidation>;

export const SurveyCommentValidation = z.object({
  poster: z.string(),
  comment: z.string(),
});
export type SurveyComment = z.infer<typeof SurveyCommentValidation>;

export const TopicValidation = z.object({
  title: z.string(),
  topicId: z.number(),
  creator: z.string(),
  posts: z.number(),
  lastPostDate: z.string(),
});
export type Topic = z.infer<typeof TopicValidation>;

export const PostDataValidation = z.object({
  poster: z.string(),
  content: z.string(),
  postDate: z.string(),
});
export type Post = z.infer<typeof PostDataValidation>;
