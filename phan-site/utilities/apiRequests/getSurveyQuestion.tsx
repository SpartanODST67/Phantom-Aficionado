import type { SurveyQuestion } from "@/utilities/types";

export async function getQuestionData(): Promise<SurveyQuestion> {
  const response = await fetch("api/survey-question");

  if (!response.ok) {
    throw new Error("Failed to fetch survey question data.");
  }

  const json = await response.json();

  return json;
}
