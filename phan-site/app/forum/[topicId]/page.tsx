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
  const tId = Number.parseInt(topicId);
  if (Number.isNaN(tId)) return <div>Bad topic ...</div>;

  //Only possible because this is a server component.
  const topicData = await getTopic(tId);

  if (!topicData) return <div>Missing topic...</div>;

  const { page } = await searchParams;
  let pageNum: number | undefined = Number.parseInt(page ?? "");
  if (Number.isNaN(pageNum)) pageNum = undefined;
  return <TopicBody {...topicData} page={pageNum} />;
}
