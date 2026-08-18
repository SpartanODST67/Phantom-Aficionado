import { redirect } from "next/dist/server/api-utils";

export async function createTopic(topicTitle: string) {
  const body = {
    topicTitle,
  };

  const response = await fetch("/api/topics", {
    method: "POST",
    body: JSON.stringify(body),
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error("Failed to create topic");
  }

  return {
    url: response.url,
    json: response.json(),
  };
}
