import { getSurveyQuestion } from "@/utilities/postgre/db";

export async function GET() {
  try {
    const data = await getSurveyQuestion();
    return Response.json(data, { status: 200 });
  } catch (e) {
    console.error("Failed to fetch survey question: ", e);
    return Response.json(
      { error: "Failed to fetch survey question." },
      { status: 500 },
    );
  }
}
