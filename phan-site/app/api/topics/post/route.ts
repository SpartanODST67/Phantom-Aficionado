import { createPost, getPosts } from "@/utilities/postgre/db";
import { Post } from "@/utilities/types";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  if (!topicId)
    return Response.json({ error: "No topic ID Provided" }, { status: 400 });

  const page = (Number.parseInt(searchParams.get("page") ?? "1") ?? 1) - 1;
  const numPostsPerPage =
    Number.parseInt(searchParams.get("numPosts") ?? "10") ?? 10;

  const data = await getPosts(
    Number.parseInt(topicId),
    page * numPostsPerPage,
    numPostsPerPage,
  );

  return Response.json(data, { status: 200 });
}

export async function POST(req: NextRequest) {
  const json = await req.json();
  await createPost(json.topicId, json.content);

  return Response.json("Success", { status: 200 });
}
