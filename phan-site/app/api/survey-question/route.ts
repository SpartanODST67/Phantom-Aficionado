import type { QuestionResponse } from "@/utilities/types";

export async function GET() {
  let data: QuestionResponse = {
    question: "Do you believe in the Phantom Thieves?",
    highlightedWords: ["Phantom", "Thieves"],
    yesCount: 67,
    noCount: 10,
    totalAnswers: 1000,
  };

  return Response.json(data, { status: 200 });
}
