"use client";

import { P5Border } from "@/components/p5Border";
import { Topic as TopicData } from "@/utilities/types";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { getTopics } from "@/utilities/apiRequests/getTopics";
import Button from "@/components/button";
import { ForumContentCreationModal } from "@/components/createForumContentModal";
import { createTopic } from "@/utilities/apiRequests/createTopic";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ErrorAlert } from "@/components/errorAlert";

export function Topics() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative flex flex-col flex-1 min-h-0 w-full gap-2">
      <div className="relative flex flex-row justify-between w-full border-b-4 border-p5-maroon">
        <h1 className="text-4xl font-header percentage-gradient text-stroke-black">
          Topics
        </h1>
        <Button className="px-4" onClick={() => setIsModalOpen(true)}>
          Create Topic
        </Button>
      </div>
      <Suspense fallback={<p>Loading topics...</p>}>
        <TopicList />
      </Suspense>
      {isModalOpen && (
        <ForumContentCreationModal
          contentNoun="topic"
          inputType="input"
          inputPlaceholder={"What do you want to talk about?"}
          setIsOpen={setIsModalOpen}
          creationFn={({ topicName }: { topicName: string }) =>
            createTopic(topicName)
          }
          contentVariable="topicName"
          additionalContentCreationData={{}}
          onCreationSuccess={(data) => {
            router.push(data.url);
          }}
          onCreationFailure={(error) => {
            console.error("Failed to create topic: ", error);
          }}
        />
      )}
    </div>
  );
}

function TopicList() {
  const params = useSearchParams();
  const searchString = params.get("search");
  let numTopics = Number.parseInt(params.get("numTopics") ?? "10");
  numTopics = Number.isNaN(numTopics) ? 10 : numTopics;
  numTopics = Math.max(1, numTopics);

  //This cache isn't all too helpful considering we end up refreshing and clearing the memory anyway.
  const topicsData = useQuery({
    queryKey: ["topics", searchString, numTopics],
    queryFn: () => getTopics(searchString ?? undefined, numTopics ?? undefined),
  });

  useEffect(() => {
    if (topicsData.status === "error") {
      console.error("Failed to fetch topics: ", topicsData.error);
    }
  }, [topicsData]);

  if (topicsData.status === "pending") {
    if (searchString)
      return <p>Searching for topics relating to {searchString}...</p>;
    return <p>Searching for topics...</p>;
  }

  if (topicsData.status === "error")
    return (
      <ErrorAlert errorMsg="Failed to fetch topics. Please try again later." />
    );

  if (!topicsData.data || topicsData.data.length == 0)
    return <p>No topics available. Maybe you can start the conversation!</p>;

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-y-auto overflow-x-hidden gap-2">
      {topicsData.data.map((t) => (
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
  const [scale] = useState(
    () => Math.floor(Math.random() * (1.25 - 0.75 + 1)) + 0.75,
  );
  const offset = scale * 65;

  return (
    <P5Border offset={offset} className="w-full">
      <div className="grid grid-cols-8 gap-1 p-1 bg-p5-black">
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
