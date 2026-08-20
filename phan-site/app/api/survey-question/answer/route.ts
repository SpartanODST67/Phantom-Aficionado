import { COGNITO_ID_TOKEN_KEY, cognitoVerifier } from "@/utilities/cognito";
import {
  answerSurveyQuestion,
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
