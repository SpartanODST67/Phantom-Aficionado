"use client";

import { P5Border } from "@/components/p5Border";
import P5Button from "@/components/button";
import { Topic as TopicData } from "@/utilities/types";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getTopics } from "@/utilities/apiRequests/getTopics";

export function Topics() {
  return (
    <div className="flex flex-col flex-1 min-h-0 w-full gap-2">
      <div className="relative flex flex-row justify-between w-full border-b-4 border-p5-maroon">
        <h1 className="text-4xl font-header percentage-gradient text-stroke-black">
          Topics
        </h1>
        <P5Button className="px-4">Create Topic</P5Button>
      </div>
      <TopicList />
    </div>
  );
}

function TopicList() {
  const params = useSearchParams();
  const searchString = params.get("search");
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [topics, setTopics] = useState<TopicData[] | null>(null);

  useEffect(() => {
    setIsLoading(true);

    getTopics(searchString ?? undefined)
      .then((r) => setTopics(r))
      .catch((r) => {
        console.error(r);
        setIsError(true);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    if (searchString)
      return <p>Searching for topics relating to {searchString}...</p>;
    return <p>Searching for topics...</p>;
  }

  if (isError) return <p>Failed to fetch topics. Please try again later.</p>;

  if (!topics || topics.length == 0)
    return <p>No topics available. Maybe you can start the conversation!</p>;

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-y-auto gap-2">
      {topics.map((t) => (
        <Topic {...t} key={t.topicId} />
      ))}
    </div>
  );
}

function Topic({
  title,
  topicId,
  creator,
  posts,
  lastPostDate,
}: Readonly<TopicData>) {
  const scale = Math.floor(Math.random() * (1.25 - 0.75 + 1)) + 0.75;
  const offset = scale * 65;

  return (
    <P5Border offset={offset}>
      <div className="max-w-full grid grid-cols-8 gap-1 p-1 bg-p5-black">
        <a
          href={`/forum/${topicId}?page=1`}
          className="text-xl col-span-3 text-cyan-400 underline"
        >
          {title}
        </a>
        <div className="flex flex-col col-span-2">
          <h1>Created By:</h1>
          <h1>{creator}</h1>
        </div>
        <div className="flex flex-col col-span-1">
          <h1>Posts:</h1>
          <h1>{posts}</h1>
        </div>
        <div className="flex flex-col col-span-2">
          <h1>Last Post:</h1>
          <h1>{lastPostDate}</h1>
        </div>
      </div>
    </P5Border>
  );
}
