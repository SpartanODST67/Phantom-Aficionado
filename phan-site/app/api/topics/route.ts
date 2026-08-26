import { COGNITO_ID_TOKEN_KEY, cognitoVerifier } from "@/utilities/cognito";
import {
  createTopic,
  getTopic,
  getTopicList,
  getUserByCognitoSub,
} from "@/utilities/postgre/db";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  if (topicId) {
    const tId = Number.parseInt(topicId);
    if (Number.isNaN(tId))
      return Response.json({ error: "Invalid topic id." }, { status: 400 });
    const data = await getTopic(tId);

    return Response.json(data);
  }

  const searchString = searchParams.get("searchString");
  const limit = Number.parseInt(searchParams.get("limit") ?? "10");
  if (Number.isNaN(limit))
    return Response.json({ error: "Invalid limit number." }, { status: 400 });
  if (limit == 0) return [];

  const data = await getTopicList(searchString, limit);

  return Response.json(data, { status: 200 });
}

export async function POST(req: NextRequest) {
  const content = await req.json();
  const cognitoToken = req.cookies.get(COGNITO_ID_TOKEN_KEY)?.value;
  let creatorId: number | undefined;
  if (cognitoToken) {
    const { sub } = await cognitoVerifier.verify(cognitoToken);
    const { id } = await getUserByCognitoSub(sub);
    creatorId = id;
  }

  const topicId = await createTopic(content.topicTitle, creatorId);
  if (!topicId) throw new Error("Failed to create topic");

  return Response.redirect(new URL(`/forum/${topicId}?page=1`, req.url), 303);
}
