"use server";

import { getTopic } from "@/utilities/postgre/db";
import TopicBody from "./TopicBody";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ topicId: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { topicId } = await params;

  //Only possible because this is a server component.
  const topicData = await getTopic(topicId);

  if (!topicData) return <div>Missing topic...</div>;

  const { page } = await searchParams;
  return <TopicBody {...topicData} page={page} />;
}
