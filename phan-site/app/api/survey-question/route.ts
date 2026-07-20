import type { QuestionResponse } from "@/utilities/types";

export async function GET() {
  let data: QuestionResponse = {
    question: "Do you believe in the Phantom Thieves?",
    highlighedWords: ["Phantom", "Thieves"],
    yesCount: 0,
    noCount: 10,
    totalAnswers: 10,
  };

  return Response.json(data);
}
