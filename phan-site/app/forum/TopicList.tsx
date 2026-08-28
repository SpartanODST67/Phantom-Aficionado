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
  const [isCreating, setIsCreating] = useState(false);

  const closeModal = useCallback(() => {
    if (!isCreating) setIsOpen(false);
  }, [isCreating]); // eslint-disable-line react-hooks/exhaustive-deps

  const modalContent = useMemo(() => {
    switch (page) {
      default:
      case 1:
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
              onClick={() => {
                if (title) setPage((prev) => prev + 1);
              }}
            >
              Create
            </Button>
          </>
        );
      case 2:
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
              <Button onClick={() => setPage((prev) => prev + 1)}>Yes</Button>
            </div>
          </>
        );
      case 3:
        return (
          <TopicCreation topicName={title} setIsCreating={setIsCreating} />
        );
    }
  }, [page, title]);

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
            {!isCreating && (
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

function TopicCreation({
  topicName,
  setIsCreating,
}: Readonly<{
  topicName: string;
  setIsCreating: Dispatch<SetStateAction<boolean>>;
}>) {
  const router = useRouter();
  const [submissionState, setSubmissionState] = useState(0);

  // Topic gets submitted twice here.
  //Strict mode, duh.
  useEffect(() => {
    setIsCreating(true);
    setSubmissionState(0); // eslint-disable-line react-hooks/set-state-in-effect

    createTopic(topicName)
      .then((r) => {
        setSubmissionState(1);
        router.push(r.url);
      })
      .catch((r) => {
        console.error("Failed to create topic: ", r);
        setSubmissionState(2);
      })
      .finally(() => setIsCreating(false));

    return () => {
      setIsCreating(false);
    };
  }, [topicName]); // eslint-disable-line react-hooks/exhaustive-deps

  const body = useMemo(() => {
    switch (submissionState) {
      default:
      case 0:
        return (
          <>
            <LoadingSpinner />
            <p className="text-center">Creating Topic...</p>
            <p className="text-center">
              Please do not leave the page at this time.
            </p>
          </>
        );
      case 1:
        return (
          <>
            <Check className="text-p5-red" />
            <p className="text-center">Topic created!</p>
          </>
        );
      case 2:
        return (
          <>
            <X className="text-p5-red" />
            <p className="text-center">Failed to create topic.</p>
            <p className="text-center">Please try again later.</p>
          </>
        );
    }
  }, [submissionState]);

  return (
    <div className="flex flex-col justify-center items-center p-4 gap-4">
      {body}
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
