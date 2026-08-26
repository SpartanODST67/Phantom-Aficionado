import { Topic } from "../types";

export async function getTopics(
  searchString?: string,
  limit = 10,
): Promise<Topic[]> {
  const searchParams = new URLSearchParams();

  if (searchString) searchParams.set("searchString", searchString);
  searchParams.set("limit", limit.toString());
  const response = await fetch(`/api/topics?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch forum topics.");
  }

  const json = await response.json();

  return json;
}

export async function getTopic(topicId: string): Promise<Topic> {
  const searchParams = new URLSearchParams();
  searchParams.set("topicId", topicId);
  const response = await fetch(`/api/topics?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch topic details");
  }

  const json = await response.json();

  return json;
}
