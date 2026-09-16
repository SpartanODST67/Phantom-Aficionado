import {
  SurveyQuestionValidation,
  type SurveyQuestion,
} from "@/utilities/types";

export async function getQuestionData(): Promise<SurveyQuestion> {
  const response = await fetch("api/survey-question");

  if (!response.ok) {
    throw new Error("Failed to fetch survey question data.");
  }

  const json = await response.json();
  const validation = SurveyQuestionValidation.safeParse(json);

  if (validation.success) {
    return validation.data;
  }

  console.error("Recieved malformed survey question data: ", validation.error);
  throw new Error("Recieved malformed survey question data", {
    cause: validation.error,
  });
}
