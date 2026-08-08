import { Post } from "@/utilities/types";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  const page = (Number.parseInt(searchParams.get("page") ?? "1") ?? 1) - 1;
  const numPostsPerPage =
    Number.parseInt(searchParams.get("numPosts") ?? "10") ?? 10;

  console.log(topicId);
  console.log(page);
  console.log(numPostsPerPage);

  let data: Post[] = [
    {
      content: "Ligma",
      poster: "Creator",
      postDate: new Date().toLocaleDateString(),
    },
    {
      content: "balls",
      poster: "Gotcha",
      postDate: new Date().toLocaleDateString(),
    },
  ];

  return Response.json(data, { status: 200 });
}

export async function POST(req: NextRequest) {
  const { body } = req;

  console.log(body);

  return Response.json("Success", { status: 200 });
}
