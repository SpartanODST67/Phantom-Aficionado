"use client";

import { PostList } from "@/app/forum/[topicId]/PostList";
import Button from "@/components/button";
import { ForumContentCreationModal } from "@/components/createForumContentModal";
import { createPost } from "@/utilities/apiRequests/createPost";
import { clamp } from "@/utilities/math";
import { Topic } from "@/utilities/types";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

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
  const router = useRouter();
  const searchParams = useSearchParams();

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
      <TopicPosts
        pages={pages}
        page={curPage}
        topicId={topicData.topicId}
        postsPerPage={postsPerPage}
      />
      {isModalOpen && (
        <ForumContentCreationModal
          contentNoun="post"
          inputType="textArea"
          inputPlaceholder="Let your truth be known..."
          setIsOpen={setIsModalOpen}
          creationFn={({
            topicId,
            content,
          }: {
            topicId: number;
            content: string;
          }) => createPost(topicId, content)}
          contentVariable={"content"}
          additionalContentCreationData={{ topicId: topicData.topicId }}
          //The cache invalidation isn't actually needed since we just refresh the page which clears the memory, duh.
          invalidateQueryKey={["topicPosts", topicData.topicId]}
          onCreationSuccess={(data) => {
            if (data?.url) {
              const destination = new URL(data.url);
              const mergedSearchParams = new URLSearchParams(searchParams);

              destination.searchParams.forEach((value, key) => {
                mergedSearchParams.set(key, value);
              });

              const query = mergedSearchParams.toString();
              router.push(
                `${destination.pathname}${query ? `?${query}` : ""}${destination.hash}`,
              );
            } else router.refresh();
          }}
          onCreationFailure={(error) => {
            console.error("Failed to create post: ", error);
          }}
        />
      )}
    </>
  );
}

function TopicPosts({
  page,
  pages,
  topicId,
  postsPerPage = 10,
}: Readonly<{
  page: number;
  pages: number;
  topicId: number;
  postsPerPage?: number;
}>) {
  return (
    <>
      <PostList page={page} topicId={topicId} postsPerPage={postsPerPage} />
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
  const searchParams = useSearchParams();

  return (
    <div className="flex flex-row font-bangers w-[25%] justify-between">
      {curPage > 1 ? (
        <button
          onClick={() => {
            const sp = new URLSearchParams(searchParams);
            sp.set("page", Math.max(1, curPage - 1).toString());
            router.replace(`/forum/${topicId}?${sp.toString()}`);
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
            const sp = new URLSearchParams(searchParams);
            sp.set("page", Math.min(totalPages, curPage + 1).toString());
            router.replace(`/forum/${topicId}?${sp.toString()}`);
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
