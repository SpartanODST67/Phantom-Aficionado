"use client";

import { P5Border } from "@/components/p5Border";
import { Topic as TopicData } from "@/utilities/types";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getTopics } from "@/utilities/apiRequests/getTopics";
import Button from "@/components/button";
import { Check, X } from "lucide-react";
import { LoadingSpinner } from "@/components/loadingSpinner";
import { RulesLink } from "@/components/rulesText";
import { createTopic } from "@/utilities/apiRequests/createTopic";
import { UseMutateFunction, useMutation } from "@tanstack/react-query";

export function Topics() {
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
      <TopicList />
      {isModalOpen && <CreateTopicModal setIsOpen={setIsModalOpen} />}
    </div>
  );
}

function CreateTopicModal({
  setIsOpen,
}: Readonly<{
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}>) {
  const [page, setPage] = useState(1);
  const [title, setTitle] = useState("");

  const router = useRouter();
  const creationMutation = useMutation({
    mutationFn: (topicName: string) => createTopic(topicName),
  });

  const closeModal = useCallback(() => {
    if (creationMutation.status !== "pending") setIsOpen(false);
  }, [creationMutation.status]);

  const modalContent = useMemo(() => {
    switch (page) {
      default:
      case 1:
        return (
          <CreateTopicName
            title={title}
            setTitle={setTitle}
            setPage={setPage}
          />
        );
      case 2:
        return (
          <TopicNameConfirmation
            title={title}
            setPage={setPage}
            createFn={creationMutation.mutate}
          />
        );
      case 3:
        switch (creationMutation.status) {
          case "error":
            return <TopicCreationFailure />;
          case "idle":
            return <div>ERROR: Topic creation mutation idle!</div>;
          case "pending":
            return <TopicCreationLoading />;
          case "success":
            return <TopicCreationSuccess />;
        }
    }
  }, [page, title, creationMutation.status]);

  useEffect(() => {
    if (creationMutation.status === "success") {
      router.push(creationMutation.data.url);
    }

    if (creationMutation.status === "error") {
      console.error("Failed to create topic: ", creationMutation.error);
    }
  }, [creationMutation.status, creationMutation.data, creationMutation.error]);

  return (
    <div
      className="absolute flex h-full w-full z-10 justify-center items-center"
      onClick={() => closeModal()}
    >
      <P5Border>
        <div
          className="relative flex flex-col items-center bg-p5-maroon p-2 gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex w-full justify-between px-1 gap-2">
            <h3 className="font-header percentage-gradient text-stroke-black text-xl">
              Create Topic
            </h3>
            {creationMutation.status !== "pending" && (
              <button
                className="font-bangers text-xl"
                onClick={() => closeModal()}
              >
                X
              </button>
            )}
          </div>
          {modalContent}
        </div>
      </P5Border>
    </div>
  );
}

function CreateTopicName({
  title,
  setTitle,
  setPage,
}: {
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
  setPage: Dispatch<SetStateAction<number>>;
}) {
  return (
    <>
      <input
        className="text-white bg-p5-black border-2 border-white w-75 p-2"
        placeholder="What do you want to talk about?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <p>
        Make sure your topic does not violate any of our <RulesLink />.
      </p>
      <Button
        disabled={!title}
        onClick={() => {
          if (title) setPage((prev) => prev + 1);
        }}
      >
        Create
      </Button>
    </>
  );
}

function TopicNameConfirmation({
  title,
  setPage,
  createFn,
}: {
  title: string;
  setPage: Dispatch<SetStateAction<number>>;
  createFn: UseMutateFunction<
    {
      url: string;
    },
    Error,
    string,
    unknown
  >;
}) {
  return (
    <>
      <p className="text-white bg-p5-black border-2 border-white p-2">
        {title}
      </p>
      <p>
        Make sure your topic does not violate any of our <RulesLink />.
      </p>
      <p>Is that right?</p>
      <div className="flex flex-row w-full justify-center gap-4">
        <Button onClick={() => setPage((prev) => prev - 1)}>No</Button>
        <Button
          onClick={() => {
            setPage((prev) => prev + 1);
            createFn(title);
          }}
        >
          Yes
        </Button>
      </div>
    </>
  );
}

function TopicCreationLoading() {
  return (
    <>
      <LoadingSpinner />
      <p className="text-center">Creating Topic...</p>
      <p className="text-center">Please do not leave the page at this time.</p>
    </>
  );
}

function TopicCreationSuccess() {
  return (
    <>
      <Check className="text-p5-red" />
      <p className="text-center">Topic created!</p>
    </>
  );
}

function TopicCreationFailure() {
  return (
    <>
      <X className="text-p5-red" />
      <p className="text-center">Failed to create topic.</p>
      <p className="text-center">Please try again later.</p>
    </>
  );
}

function TopicList() {
  const params = useSearchParams();
  const searchString = params.get("search");
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [topics, setTopics] = useState<TopicData[] | null>(null);

  useEffect(() => {
    setIsLoading(true); // eslint-disable-line react-hooks/set-state-in-effect
    setIsError(false);

    getTopics(searchString ?? undefined)
      .then((r) => setTopics(r))
      .catch((r) => {
        console.error(r);
        setIsError(true);
      })
      .finally(() => setIsLoading(false));
  }, [searchString]);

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
  const [scale] = useState(
    () => Math.floor(Math.random() * (1.25 - 0.75 + 1)) + 0.75,
  );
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
