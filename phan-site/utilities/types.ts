export interface QuestionResponse {
  question: string;
  highlightedWords: string[];
  yesCount: number;
  noCount: number;
  totalAnswers: number;
}

export interface Topic {
  title: string;
  topicId: string;
  creator: string;
  posts: number;
  lastPostDate: string;
}
