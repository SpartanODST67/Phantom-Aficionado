"use client";

import { PostList } from "@/app/forum/[topicId]/PostList";
import Button from "@/components/button";
import { LoadingSpinner } from "@/components/loadingSpinner";
import { P5Border } from "@/components/p5Border";
import { RulesLink } from "@/components/rulesText";
import { createPost } from "@/utilities/apiRequests/createPost";
import { clamp } from "@/utilities/math";
import { Topic } from "@/utilities/types";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

interface Params extends Topic {
  postsPerPage?: number;
  page?: number;
}

export default function TopicBody({
  postsPerPage = 10,
  page = 1,
  ...topicData
}: Readonly<Params>) {
  postsPerPage = clamp(1, postsPerPage, 100);
  const pages = Math.ceil(topicData.posts / postsPerPage);
  const curPage = Math.max(Math.min(page, pages), 1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="flex w-full justify-between items-end border-b-4 border-p5-maroon">
        <div className="flex flex-col">
          <Link href="/forum" className="text-cyan-400 underline">
            {"< "} Back to Topics
          </Link>
          <h1 className="font-header text-3xl text-stroke-black percentage-gradient">
            {topicData.title}
          </h1>
        </div>
        <Button className="px-4 h-fit" onClick={() => setIsModalOpen(true)}>
          Create Post
        </Button>
      </div>
      <TopicPosts pages={pages} page={curPage} topicId={topicData.topicId} />
      {isModalOpen && (
        <CreatePostModal
          topicId={topicData.topicId}
          setIsOpen={setIsModalOpen}
        />
      )}
    </>
  );
}

function CreatePostModal({
  topicId,
  setIsOpen,
}: Readonly<{
  topicId: number;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}>) {
  const [page, setPage] = useState(1);
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const closeModal = useCallback(() => {
    if (!isSubmitting) setIsOpen(false);
  }, [isSubmitting]); //eslint-disable-line react-hooks/exhaustive-deps

  const modalContent = useMemo(() => {
    switch (page) {
      default:
      case 1:
        return (
          <>
            <textarea
              className="text-white bg-p5-black border-2 border-white w-75 h-25 p-2"
              placeholder="Let your truth be known..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <p>
              Make sure your post does not violate any of our <RulesLink />.
            </p>
            <Button
              onClick={() => {
                if (content) setPage((prev) => prev + 1);
              }}
            >
              Post
            </Button>
          </>
        );
      case 2:
        return (
          <>
            <p className="text-white bg-p5-black border-2 border-white p-2">
              {content}
            </p>
            <p>
              Make sure your post does not violate any of our <RulesLink />.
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
          <PostSubmission
            topicId={topicId}
            postContent={content}
            setIsSubmitting={setIsSubmitting}
          />
        );
    }
  }, [page, content, topicId]);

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
              Create Post
            </h3>
            {!isSubmitting && (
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

function PostSubmission({
  topicId,
  postContent,
  setIsSubmitting,
}: Readonly<{
  topicId: number;
  postContent: string;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
}>) {
  const router = useRouter();
  const [submissionState, setSubmissionState] = useState(0);

  useEffect(() => {
    setIsSubmitting(true);
    setSubmissionState(0); //eslint-disable-line react-hooks/set-state-in-effect

    createPost(topicId, postContent)
      .then((r) => {
        if (r?.url) router.replace(r.url);
        setSubmissionState(1);
      })
      .catch((r) => {
        console.error("Failed to create post: ", r);
        setSubmissionState(2);
      })
      .finally(() => setIsSubmitting(false));

    return () => {
      setIsSubmitting(false);
    };
  }, [topicId, postContent]); //eslint-disable-line react-hooks/exhaustive-deps

  const body = useMemo(() => {
    switch (submissionState) {
      default:
      case 0:
        return (
          <>
            <LoadingSpinner />
            <p className="text-center">Submitting post...</p>
            <p className="text-center">
              Please do not leave the page at this time.
            </p>
          </>
        );
      case 1:
        return (
          <>
            <Check className="text-p5-red" />
            <p className="text-center">Post submitted!</p>
          </>
        );
      case 2:
        return (
          <>
            <X className="text-p5-red" />
            <p className="text-center">Failed to submit post.</p>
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

function TopicPosts({
  page,
  pages,
  topicId,
}: Readonly<{
  page: number;
  pages: number;
  topicId: number;
}>) {
  return (
    <>
      <PostList page={page} topicId={topicId} />
      <PageNav curPage={page} totalPages={pages} topicId={topicId} />
    </>
  );
}

interface PageNavProps {
  curPage: number;
  totalPages: number;
  topicId: number;
}

function PageNav({ curPage, totalPages, topicId }: Readonly<PageNavProps>) {
  const router = useRouter();

  return (
    <div className="flex flex-row font-bangers w-[25%] px-4 justify-between">
      {curPage > 1 ? (
        <button
          onClick={() => {
            router.replace(
              `/forum/${topicId}?page=${Math.max(1, curPage - 1)}`,
            );
          }}
        >
          {"<-"}
        </button>
      ) : (
        <span />
      )}
      <p>
        <span className="text-cyan-400">{curPage}</span>/
        <span>{totalPages}</span>
      </p>
      {curPage < totalPages ? (
        <button
          onClick={() => {
            router.replace(
              `/forum/${topicId}?page=${Math.min(totalPages, curPage + 1)}`,
            );
          }}
        >
          {" ->"}
        </button>
      ) : (
        <span />
      )}
    </div>
  );
}
