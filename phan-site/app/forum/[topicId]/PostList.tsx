"use client";

import { ErrorAlert } from "@/components/errorAlert";
import { P5Border } from "@/components/p5Border";
import { getPosts } from "@/utilities/apiRequests/getPosts";
import { cn } from "@/utilities/cn";
import { Post as PostData } from "@/utilities/types";
import { useQuery } from "@tanstack/react-query";
import { JSX, useEffect } from "react";

export function PostList({
  topicId,
  page,
  postsPerPage = 10,
}: Readonly<{ topicId: number; page: number; postsPerPage?: number }>) {
  const postsData = useQuery({
    queryKey: ["topicPosts", topicId, page, postsPerPage],
    queryFn: () => getPosts(topicId, page, postsPerPage),
  });

  useEffect(() => {
    if (postsData.status === "error") {
      console.error("Failed to fetch posts: ", postsData.error);
    }
  }, [postsData]);

  let content: JSX.Element | JSX.Element[];

  if (postsData.status === "pending")
    content = <p>Finding what people are saying...</p>;
  else if (postsData.status === "error")
    content = (
      <ErrorAlert errorMsg="Failed to fetch posts for this topic. Please try again later." />
    );
  else if (!postsData.data || postsData.data.length == 0)
    content = (
      <p>
        It&apos;s pretty quiet in here. What if you started the conversation?
      </p>
    );
  else
    content = postsData.data.map((p, i) => (
      <Post {...p} altColor={i % 2 == 1} key={i} />
    ));

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full overflow-y-auto gap-4">
      {content}
    </div>
  );
}

interface PostProps extends PostData {
  altColor?: boolean;
}

function Post({
  poster,
  content,
  postDate,
  altColor = false,
}: Readonly<PostProps>) {
  return (
    <div className="flex flex-col w-full">
      <P5Border offset={90}>
        <div className="flex flex-row gap-2 text-p5-black">
          <h2>{poster}</h2>
          <h3>{postDate}</h3>
        </div>
      </P5Border>
      <P5Border className="w-full">
        <div
          className={cn(
            "flex flex-col w-full px-2 py-1",
            altColor ? "bg-p5-gray" : "bg-p5-black",
          )}
        >
          <p>{content}</p>
        </div>
      </P5Border>
    </div>
  );
}
