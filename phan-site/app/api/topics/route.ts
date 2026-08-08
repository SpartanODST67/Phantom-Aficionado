import { Topic } from "@/utilities/types";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  if (topicId) {
    let data = await getTopic(topicId);

    return Response.json(data);
  }

  const searchString = searchParams.get("searchString");
  let data = await getTopicList(searchString);

  return Response.json(data, { status: 200 });
}

export function getTopicList(searchString: string | null): Promise<Topic[]> {
  console.log(searchString);

  return Promise.resolve([
    {
      title: "Test Topic 1",
      topicId: "1",
      creator: "Your Mom",
      posts: 10,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 2",
      topicId: "2",
      creator: "Your Dad",
      posts: 20,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 3",
      topicId: "3",
      creator: "Your Brother",
      posts: 30,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 4",
      topicId: "4",
      creator: "Your Sister",
      posts: 40,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 5",
      topicId: "5",
      creator: "Your Aunt",
      posts: 50,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 6",
      topicId: "6",
      creator: "Your Uncle",
      posts: 60,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 7",
      topicId: "7",
      creator: "Your Niece",
      posts: 70,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 8",
      topicId: "8",
      creator: "Your Nephew",
      posts: 80,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 9",
      topicId: "9",
      creator: "You",
      posts: 90,
      lastPostDate: new Date().toLocaleDateString(),
    },
    {
      title: "Test Topic 10",
      topicId: "10",
      creator: "Your Soul",
      posts: 100,
      lastPostDate: new Date().toLocaleDateString(),
    },
  ]);
}

export function getTopic(topicId: string): Promise<Topic> {
  console.log(topicId);

  return Promise.resolve({
    title: "Test Topic 1",
    topicId: "1",
    creator: "Your Mom",
    posts: 10,
    lastPostDate: new Date().toLocaleDateString(),
  });
}

export async function POST(req: NextRequest) {
  const { body } = req;

  console.log(body);

  return Response.json("Success", { status: 200 });
}
