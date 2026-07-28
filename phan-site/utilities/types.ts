export interface QuestionResponse {
  question: string;
  highlightedWords: string[];
  yesCount: number;
  noCount: number;
  totalAnswers: number;
}
