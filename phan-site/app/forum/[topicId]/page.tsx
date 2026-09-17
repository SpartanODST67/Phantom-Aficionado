"use server";

import { getTopic } from "@/utilities/postgre/db";
import TopicBody from "./TopicBody";
import { Suspense } from "react";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ topicId: string }>;
  searchParams: Promise<{ page?: string; postsPerPage?: string }>;
}) {
  const { topicId } = await params;
  const tId = Number.parseInt(topicId);
  if (Number.isNaN(tId)) return <div>Bad topic ...</div>;

  //Only possible because this is a server component.
  const topicData = await getTopic(tId);

  if (!topicData) return <div>Missing topic...</div>;

  const { page, postsPerPage } = await searchParams;
  let pageNum: number | undefined = Number.parseInt(page ?? "");
  let postCount: number | undefined = Number.parseInt(postsPerPage ?? "");
  if (Number.isNaN(pageNum)) pageNum = undefined;
  if (Number.isNaN(postCount)) postCount = undefined;
  return (
    <Suspense fallback={null}>
      <TopicBody {...topicData} page={pageNum} postsPerPage={postCount} />
    </Suspense>
  );
}
