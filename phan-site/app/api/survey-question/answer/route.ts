import { COGNITO_ID_TOKEN_KEY, cognitoVerifier } from "@/utilities/cognito";
import {
  answerSurveyQuestion,
  getLatestSurveyComments,
  getUserByCognitoSub,
} from "@/utilities/postgre/db";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const RequestJsonSchema = z.object({
  questionId: z.number(),
  response: z.boolean(),
  comment: z.string().nullable().optional(),
});

export async function POST(req: NextRequest) {
  const validation = RequestJsonSchema.safeParse(await req.json());
  if (validation.error) {
    console.error("Answer submission validation error: ", validation.error);
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const { questionId, response, comment } = validation.data;
  const idToken = req.cookies.get(COGNITO_ID_TOKEN_KEY)?.value;
  let userId: number | undefined;
  if (idToken) {
    try {
      const { sub } = await cognitoVerifier.verify(idToken);
      const { id } = await getUserByCognitoSub(sub);
      userId = id;
    } catch (e) {
      console.error("Cognito error: ", e);
      return NextResponse.json(
        { error: "Failed to get user information." },
        { status: 502 },
      );
    }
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
  const { searchParams } = new URL(req.url);
  const questionId = Number.parseInt(searchParams.get("questionId") ?? "NaN");
  if (Number.isNaN(questionId))
    return NextResponse.json(
      { error: "Invalid question id." },
      { status: 400 },
    );

  const limit = Number.parseInt(searchParams.get("limit") ?? "10");
  if (Number.isNaN(limit))
    return NextResponse.json(
      { error: "Invalid limit number." },
      { status: 400 },
    );

  try {
    const comments = await getLatestSurveyComments(questionId, limit);

    return NextResponse.json(comments, { status: 200 });
  } catch (e) {
    console.error("Failed to get survey comments: ", e);
    return NextResponse.json(
      { error: "Failed to fetch comments." },
      { status: 500 },
    );
  }
}
