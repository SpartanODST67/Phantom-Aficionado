import { getTopic } from "@/app/api/topics/route";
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

  const { page } = await searchParams;
  return <TopicBody {...topicData} page={page} />;
}
