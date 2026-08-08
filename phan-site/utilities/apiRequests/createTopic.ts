export async function createTopic(topicTitle: string) {
  const body = {
    topicTitle,
  };

  const response = await fetch("/api/topics", {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to create topic");
  }

  const json = await response.json();

  return json;
}
