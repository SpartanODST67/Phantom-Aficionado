import { Post as PostData, PostDataValidation } from "@/utilities/types";

export async function getPosts(
  topicId: number,
  page: number,
  postsPerPage = 10,
): Promise<PostData[]> {
  const searchParams = new URLSearchParams();
  searchParams.set("topicId", topicId.toString());
  searchParams.set("page", page.toString());
  searchParams.set("postsPerPage", postsPerPage.toString());

  const response = await fetch(`/api/topics/post?${searchParams.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch posts.");

  const json = await response.json();
  const validation = PostDataValidation.array().safeParse(json);

  if (validation.success) return validation.data;

  console.error("Recieved malformed post data: ", validation.error);
  throw new Error("Recieved malformed post data", { cause: validation.error });
}
