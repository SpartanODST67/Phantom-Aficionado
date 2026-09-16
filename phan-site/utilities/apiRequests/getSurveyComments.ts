import { SurveyComment, SurveyCommentValidation } from "../types";

export async function getSurveyComments(
  questionId: number,
  limit = 10,
): Promise<SurveyComment[]> {
  const searchParams = new URLSearchParams();
  searchParams.set("questionId", questionId.toString());
  searchParams.set("limit", limit.toString());

  const response = await fetch(
    `/api/survey-question/answer?${searchParams.toString()}`,
  );
  if (!response.ok) throw new Error("Failed to fetch surey comments.");

  const json = await response.json();
  const validation = SurveyCommentValidation.array().safeParse(json);

  if (validation.success) return validation.data;

  console.error("Recieved malformed comment data: ", validation.error);
  throw new Error("Recieved malformed comment data", {
    cause: validation.error,
  });
}
