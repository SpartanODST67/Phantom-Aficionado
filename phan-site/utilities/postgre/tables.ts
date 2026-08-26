export interface Topics {
  id: number;
  title: string;
  creator_id: number | null;
  create_time: Date;
}

export interface TopicsWithPostGroup extends Topics {
  posts: number;
  last_post?: Date;
}

export interface Posts {
  id: number;
  content: string;
  poster_id: number | null;
  topic_id: number;
  create_time: Date;
}

export interface Users {
  id: number;
  username: string;
  cognito_sub: string | null;
  create_time: Date;
}

export interface SurveyQuestions {
  id: number;
  question: string;
  create_time: Date;
}

export interface SurveyAnswers {
  id: number;
  question_id: number;
  submitter_id: number | null;
  comment: string | null;
  response: boolean;
  create_time: Date;
}

export interface SurveyQuestionHighlights {
  question_id: number;
  word: string;
}
