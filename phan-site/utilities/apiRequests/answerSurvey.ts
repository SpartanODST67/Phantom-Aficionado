export async function answerSurvey(
  questionId: number,
  agreement: boolean,
  comment: string | null = null,
) {
  const body = {
    questionId,
    comment,
    response: agreement,
  };

  const response = await fetch("api/survey-question/answer", {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!response.ok) throw new Error("Failed to submit survey answer!");
}
