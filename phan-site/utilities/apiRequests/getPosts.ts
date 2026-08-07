export async function getPosts(
  topicId: string,
  page: string,
  postsPerPage = 10,
) {
  const searchParams = new URLSearchParams();
  searchParams.set("topicId", topicId);
  searchParams.set("page", page);
  searchParams.set("postsPerPage", postsPerPage.toString());

  const response = await fetch(`/api/topics/post?${searchParams.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch posts.");

  const json = await response.json();

  return json;
}
