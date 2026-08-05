import P5Trapezoid from "@/assets/P5Trapezoid.svg";
import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import Button from "@/components/button";
import MainContent from "@/components/mainContent";
import { P5Border } from "@/components/p5Border";
import { cn } from "@/utilities/cn";

export default async function Page({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = await params;

  //TODO fetch topic details

  return (
    <div className="flex flex-1 relative w-screen min-h-0 overflow-hidden">
      <MainContent className="items-center pb-14 gap-8 overflow-x-hidden overflow-y-auto mt-0 my-4">
        <div className="flex w-full justify-between border-b-4 border-p5-maroon">
          <h1 className="font-header text-3xl text-stroke-black percentage-gradient">
            {topicId}
          </h1>
          <Button className="px-4">Create Post</Button>
        </div>
        <div className="flex flex-col flex-1 min-h-0 w-full overflow-y-auto gap-4">
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
          <Post poster="Your Mom" content="Ligma balls" postDate={new Date()} />
        </div>
        <PageNav curPage={2} totalPages={10} />
      </MainContent>
      <P5Trapezoid className="absolute top-0 -left-10 rotate-170 w-[150vw] aspect-2/1" />
      <P5TriangleRight className="absolute -bottom-5 -right-20 w-[150vw] aspect-2/1 -rotate-10" />
    </div>
  );
}

interface PostProps {
  poster: string;
  content: string;
  postDate: Date;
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
          <h3>{postDate.toLocaleDateString()}</h3>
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
