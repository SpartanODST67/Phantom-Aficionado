import { COGNITO_ID_TOKEN_KEY, cognitoVerifier } from "@/utilities/cognito";
import {
  answerSurveyQuestion,
  getLatestSurveyComments,
  getUserByCognitoSub,
} from "@/utilities/postgre/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { questionId, response, comment } = await req.json();
  const idToken = req.cookies.get(COGNITO_ID_TOKEN_KEY)?.value;
  let userId: number | undefined;
  if (idToken) {
    const { sub } = await cognitoVerifier.verify(idToken);
    const { id } = await getUserByCognitoSub(sub);
    userId = id;
  }

  try {
    await answerSurveyQuestion(questionId, response, comment, userId);
  } catch (e) {
    console.error("Failed to submit response: ", e);
    return NextResponse.json(
      { error: "Failed to submit response!" },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "Success!" }, { status: 200 });
}

export async function GET(req: NextRequest) {
  console.log("AAAAAAAAAA");
  const { searchParams } = new URL(req.url);
  const questionId = Number.parseInt(searchParams.get("questionId") ?? "NaN");
  const limit = Number.parseInt(searchParams.get("limit") ?? "0");

  if (Number.isNaN(questionId))
    return NextResponse.json(
      { error: "Invalid question id." },
      { status: 400 },
    );

  const comments = await getLatestSurveyComments(questionId, limit);

  return NextResponse.json(comments, { status: 200 });
}
