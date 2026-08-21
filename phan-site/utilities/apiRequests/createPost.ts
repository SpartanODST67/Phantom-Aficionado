export async function createPost(topicId: number, content: string) {
  const body = {
    topicId,
    content,
  };

  const response = await fetch("/api/topics/post", {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to create post");
  }

  const json = await response.json();

  return json;
}
