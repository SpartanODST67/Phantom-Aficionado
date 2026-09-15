import { COGNITO_ID_TOKEN_KEY, cognitoVerifier } from "@/utilities/cognito";
import {
  createPost,
  getPosts,
  getTopicPageNumber,
  getUserByCognitoSub,
} from "@/utilities/postgre/db";
import { NextRequest } from "next/server";
import z from "zod";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const topicId = searchParams.get("topicId");
  if (!topicId) {
    console.error("No topic id provided.");
    return Response.json({ error: "No topic ID Provided" }, { status: 400 });
  }

  const tId = Number.parseInt(topicId);
  const page = Math.max(
    0,
    (Number.parseInt(searchParams.get("page") ?? "1") ?? 1) - 1,
  );
  const numPostsPerPage =
    Number.parseInt(searchParams.get("postsPerPage") ?? "10") ?? 10;

  if (
    Number.isNaN(tId) ||
    Number.isNaN(page) ||
    Number.isNaN(numPostsPerPage)
  ) {
    console.error(
      "Malformed request params ",
      "tId: ",
      Number.isNaN(tId),
      ", page: ",
      Number.isNaN(page),
      ", numPostsPerPage: ",
      Number.isNaN(numPostsPerPage),
    );
    return Response.json(
      { error: "Malformed request params." },
      { status: 400 },
    );
  }

  try {
    const data = await getPosts(tId, page * numPostsPerPage, numPostsPerPage);
    return Response.json(data, { status: 200 });
  } catch (e) {
    console.error("Failed to fetch posts: ", e);
    return Response.json({ error: "Failed to fetch posts." }, { status: 500 });
  }
}

const RequestJsonSchema = z.object({
  topicId: z.number(),
  content: z.string(),
  postsPerPage: z.number().optional(),
});

export async function POST(req: NextRequest) {
  const validation = RequestJsonSchema.safeParse(await req.json());
  if (validation.error) {
    console.error("Post submission validation error ", validation.error);
    return Response.json(
      { error: "Invalid post request params." },
      { status: 400 },
    );
  }

  const cognitoToken = req.cookies.get(COGNITO_ID_TOKEN_KEY)?.value;
  let posterId: number | undefined;
  if (cognitoToken) {
    try {
      const { sub } = await cognitoVerifier.verify(cognitoToken);
      const { id } = await getUserByCognitoSub(sub);
      posterId = id;
    } catch (e) {
      console.error("Cognito error: ", e);
      return Response.json(
        { error: "Failed to retrieve user." },
        { status: 500 },
      );
    }
  }

  try {
    const { topicId, content } = validation.data;
    await createPost(topicId, content, posterId);
  } catch (e) {
    console.error("Failed to create post: ", e);
    return Response.json({ error: "Failed to create post" }, { status: 500 });
  }

  try {
    const { topicId } = validation.data;
    let { postsPerPage } = validation.data;
    if (!postsPerPage || Number.isNaN(postsPerPage)) postsPerPage = 10;

    const page = await getTopicPageNumber(topicId, postsPerPage);

    return Response.redirect(
      new URL(`/forum/${topicId}?page=${page}`, req.nextUrl).toString(),
    );
  } catch (e) {
    console.error("Failed to find the page of post: ", e);
    return Response.json(
      { warnings: "Failed to find page where post lives." },
      { status: 200 },
    );
  }
}
