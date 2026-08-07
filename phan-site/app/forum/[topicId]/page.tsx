import { getTopic } from "@/app/api/topics/route";
import Button from "@/components/button";
import { P5Border } from "@/components/p5Border";
import { cn } from "@/utilities/cn";
import { Post as PostData } from "@/utilities/types";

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

  return (
    <>
      <div className="flex w-full justify-between border-b-4 border-p5-maroon">
        <h1 className="font-header text-3xl text-stroke-black percentage-gradient">
          {topicData.title}
        </h1>
        <Button className="px-4">Create Post</Button>
      </div>
      <div className="flex flex-col flex-1 min-h-0 w-full overflow-y-auto gap-4">
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
        <Post
          poster="Your Mom"
          content="Ligma balls"
          postDate={new Date().toLocaleDateString()}
        />
      </div>
      <PageNav curPage={2} totalPages={10} />
    </>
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
            "flex flex-col w-full",
            altColor ? "bg-p5-gray" : "bg-p5-black",
          )}
        >
          <p>{content}</p>
        </div>
      </P5Border>
    </div>
  );
}

interface PageNavProps {
  curPage: number;
  totalPages: number;
}

function PageNav({ curPage, totalPages }: Readonly<PageNavProps>) {
  return (
    <div className="flex flex-row font-bangers w-[25%] px-4 justify-between">
      {curPage > 1 ? <button>{"<-"}</button> : <span />}
      <p>
        <span className="text-cyan-400">{curPage}</span>/
        <span>{totalPages}</span>
      </p>
      {curPage < totalPages ? <button>{" ->"}</button> : <span />}
    </div>
  );
}
