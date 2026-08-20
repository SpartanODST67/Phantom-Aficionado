export async function getSurveyComments(questionId: number, limit = 10) {
  const searchParams = new URLSearchParams();
  searchParams.set("questionId", questionId.toString());
  searchParams.set("limit", limit.toString());

  const response = await fetch(
    `/api/survey-question/answer?${searchParams.toString()}`,
  );
  if (!response.ok) throw new Error("Failed to fetch surey comments.");

  const json = await response.json();
  return json as { poster: string; comment: string }[];
}
