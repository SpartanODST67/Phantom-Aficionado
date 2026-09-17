import { COGNITO_ID_TOKEN_KEY } from "@/utilities/cognito";
import {
  getUserByCognitoToken,
  getUserByCognitoTokenErrorHandle,
} from "@/utilities/getUserWithCognitoToken";
import { createTopic, getTopic, getTopicList } from "@/utilities/postgre/db";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const topicId = searchParams.get("topicId");
  if (topicId) {
    const tId = Number.parseInt(topicId);
    if (Number.isNaN(tId)) {
      console.error("Invalid topic id.");
      return Response.json({ error: "Invalid topic id." }, { status: 400 });
    }
    try {
      const data = await getTopic(tId);
      return Response.json(data);
    } catch (e) {
      console.error("Failed to get topic data.", e);
      return Response.json({ error: "Failed to get topic." }, { status: 500 });
    }
  }

  const searchString = searchParams.get("searchString");
  const limit = Number.parseInt(searchParams.get("limit") ?? "10");
  if (Number.isNaN(limit))
    return Response.json({ error: "Invalid limit number." }, { status: 400 });
  if (limit == 0) return Response.json([], { status: 200 });

  try {
    const data = await getTopicList(searchString, limit);
    return Response.json(data, { status: 200 });
  } catch (e) {
    console.error("Failed to fetch topic list.", e);
    return Response.json(
      { error: "Failed to fetch topic list." },
      { status: 500 },
    );
  }
}

const RequestJsonSchema = z.object({
  topicTitle: z.string(),
});

export async function POST(req: NextRequest) {
  const validation = RequestJsonSchema.safeParse(await req.json());
  if (validation.error) {
    console.error("Invalid post request: ", validation.error);
    return NextResponse.json(
      { error: "Invalid body params." },
      { status: 500 },
    );
  }

  const cognitoToken = req.cookies.get(COGNITO_ID_TOKEN_KEY)?.value;
  let creatorId: number | undefined;
  if (cognitoToken) {
    try {
      creatorId = (await getUserByCognitoToken(cognitoToken)).id;
    } catch (e) {
      return getUserByCognitoTokenErrorHandle(e);
    }
  }

  const { topicTitle } = validation.data;
  try {
    const topicId = await createTopic(topicTitle, creatorId);
    if (!topicId) throw new Error("Failed to create topic");
    return NextResponse.redirect(
      new URL(`/forum/${topicId}?page=1`, req.url),
      303,
    );
  } catch (e) {
    console.error("Failed to create topic: ", e);
    return NextResponse.json(
      { error: "Failed to create topic." },
      { status: 500 },
    );
  }
}
