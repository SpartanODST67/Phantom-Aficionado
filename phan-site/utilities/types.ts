export interface SurveyQuestion {
  questionId: number;
  question: string;
  highlightedWords: string[];
  yesCount: number;
  noCount: number;
  totalAnswers: number;
}

export interface Topic {
  title: string;
  topicId: number;
  creator: string;
  posts: number;
  lastPostDate: string;
}

export interface Post {
  poster: string;
  content: string;
  postDate: string;
}
