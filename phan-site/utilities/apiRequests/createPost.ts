export async function createPost(topicId: number, content: string) {
  const body = {
    topicId,
    content,
  };

  const response = await fetch("/api/topics/post", {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!response.ok && !response.redirected) {
    throw new Error("Failed to create post");
  }

  if (response.redirected)
    return {
      url: response.url,
    };
}
