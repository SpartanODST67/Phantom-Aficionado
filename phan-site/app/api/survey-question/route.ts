import { getSurveyQuestion } from "@/utilities/postgre/db";

export async function GET() {
  const data = await getSurveyQuestion();
  return Response.json(data, { status: 200 });
}
