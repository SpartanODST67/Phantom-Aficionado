"use client";

import { P5Border } from "@/components/p5Border";
import { getPosts } from "@/utilities/apiRequests/getPosts";
import { cn } from "@/utilities/cn";
import { Post as PostData } from "@/utilities/types";
import { JSX, useEffect, useState } from "react";

export function PostList({
  topicId,
  page,
}: Readonly<{ topicId: number; page: number }>) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [posts, setPosts] = useState<PostData[] | null>(null);

  useEffect(() => {
    setIsLoading(true); //eslint-disable-line react-hooks/set-state-in-effect

    getPosts(topicId, page, 10)
      .then((r) => setPosts(r))
      .catch(() => setIsError(true))
      .finally(() => setIsLoading(false));
  }, [topicId, page]);

  let content: JSX.Element | JSX.Element[];

  if (isLoading) content = <p>Finding what people are saying...</p>;
  else if (isError)
    content = (
      <p>Failed to fetch posts for this topic. Please try again later.</p>
    );
  else if (!posts || posts.length == 0)
    content = (
      <p>
        It&apos;s pretty quiet in here. What if you started the conversation?
      </p>
    );
  else
    content = posts.map((p, i) => (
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
