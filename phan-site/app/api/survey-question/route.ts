import { getSurveyQuestion } from "@/utilities/postgre/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await getSurveyQuestion();
    return NextResponse.json(data, { status: 200 });
  } catch (e) {
    console.error("Failed to fetch survey question: ", e);
    return NextResponse.json(
      { error: "Failed to fetch survey question." },
      { status: 500 },
    );
  }
}
