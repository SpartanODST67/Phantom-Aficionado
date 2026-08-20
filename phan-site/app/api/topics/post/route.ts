import { COGNITO_ID_TOKEN_KEY, cognitoVerifier } from "@/utilities/cognito";
import {
  createPost,
  getPosts,
  getUserByCognitoSub,
} from "@/utilities/postgre/db";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  if (!topicId)
    return Response.json({ error: "No topic ID Provided" }, { status: 400 });

  const tId = Number.parseInt(topicId);
  const page = (Number.parseInt(searchParams.get("page") ?? "1") ?? 1) - 1;
  const numPostsPerPage =
    Number.parseInt(searchParams.get("numPosts") ?? "10") ?? 10;

  if (Number.isNaN(tId) || Number.isNaN(page) || Number.isNaN(numPostsPerPage))
    return Response.json(
      { error: "Malformed request params." },
      { status: 400 },
    );

  const data = await getPosts(tId, page * numPostsPerPage, numPostsPerPage);

  return Response.json(data, { status: 200 });
}

export async function POST(req: NextRequest) {
  const cognitoToken = req.cookies.get(COGNITO_ID_TOKEN_KEY)?.value;
  let posterId: number | undefined;
  if (cognitoToken) {
    const { sub } = await cognitoVerifier.verify(cognitoToken);
    const { id } = await getUserByCognitoSub(sub);
    posterId = id;
  }

  const json = await req.json();
  await createPost(json.topicId, json.content, posterId);

  return Response.json("Success", { status: 200 });
}
