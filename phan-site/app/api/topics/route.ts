import { createTopic, getTopic, getTopicList } from "@/utilities/postgre/db";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  if (topicId) {
    let data = await getTopic(topicId);

    return Response.json(data);
  }

  const searchString = searchParams.get("searchString");
  let data = await getTopicList(searchString);

  return Response.json(data, { status: 200 });
}

export async function POST(req: NextRequest) {
  const content = await req.json();
  const topicId = await createTopic(content.topicTitle);

  if (!topicId) throw new Error("Failed to create topic");

  return Response.redirect(new URL(`/forum/${topicId}?page=1`, req.url), 303);
}
