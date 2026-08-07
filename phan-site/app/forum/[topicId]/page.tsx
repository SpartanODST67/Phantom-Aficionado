import { PostList } from "@/app/api/topics/post/PostList";
import { getTopic } from "@/app/api/topics/route";
import Button from "@/components/button";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ topicId: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { topicId } = await params;
  const { page } = await searchParams;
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
      <PostList page={page ?? "1"} topicId={topicId} />
      <PageNav curPage={2} totalPages={10} />
    </>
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
