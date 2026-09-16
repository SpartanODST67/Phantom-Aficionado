import { Topic, TopicValidation } from "../types";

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
  const validation = TopicValidation.array().safeParse(json);

  if (validation.success) {
    return validation.data;
  }

  console.error("Recieved malformed topic data list: ", validation.error);
  throw new Error("Recieved malformed topic data list", {
    cause: validation.error,
  });
}

export async function getTopic(topicId: string): Promise<Topic> {
  const searchParams = new URLSearchParams();
  searchParams.set("topicId", topicId);
  const response = await fetch(`/api/topics?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch topic details");
  }

  const json = await response.json();
  const validation = TopicValidation.safeParse(json);

  if (validation.success) {
    return validation.data;
  }

  console.error("Recieved malformed topic data: ", validation.error);
  throw new Error("Recieved malformed topic data: ", validation.error);
}
