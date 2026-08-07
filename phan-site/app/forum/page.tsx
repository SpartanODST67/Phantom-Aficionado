import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import MainContent from "@/components/mainContent";
import { P5Border } from "@/components/p5Border";
import P5Button from "@/components/button";

export default function ForumView() {
  return (
    <div className="flex flex-1 relative w-screen min-h-0 overflow-hidden">
      <MainContent className="items-center justify-between my-8 gap-8 overflow-x-hidden overflow-y-auto">
        <SearchBar />
        <Topics />
        <p className="text-xs opacity-75">
          We can't show every topic available unless we want to blow up your or
          our computers. If you don't see what you're looking for, search it up
          or make a new topic if you still can't find it. Make sure that you
          follow our{" "}
          <a className="text-cyan-400 underscore opacity-100" href="/">
            rules
          </a>{" "}
          when posting.
        </p>
      </MainContent>
      <P5TriangleRight className="absolute -top-45 -right-30 w-[150vw] aspect-9/10 -skew-5" />
      <P5TriangleRight className="absolute -bottom-35 -right-20 w-[150vw] aspect-9/10 rotate-190" />
    </div>
  );
}

function SearchBar() {
  return (
    <P5Border className="w-full p-1">
      <input
        className="bg-p5-black px-2 w-full"
        placeholder="Search for a topic..."
      />
    </P5Border>
  );
}

function Topics() {
  return (
    <div className="flex flex-col flex-1 min-h-0 w-full gap-2">
      <div className="relative flex flex-row justify-between w-full border-b-4 border-p5-maroon">
        <h1 className="text-4xl font-header percentage-gradient text-stroke-black">
          Topics
        </h1>
        <P5Button className="px-4">Create Topic</P5Button>
      </div>
      <TopicList />
    </div>
  );
}

function TopicList() {
  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-y-auto gap-2">
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
      <Topic
        title="Test Topic"
        creator="Your Mom"
        posts={10}
        lastPostDate={new Date()}
      />
    </div>
  );
}

interface TopicProps {
  title: string;
  creator: string;
  posts: number;
  lastPostDate: Date;
}

function Topic({ title, creator, posts, lastPostDate }: Readonly<TopicProps>) {
  return (
    <P5Border>
      <div className="w-full grid grid-cols-8 gap-1 p-1 bg-p5-black">
        <a href="" className="text-xl col-span-3 text-cyan-400 underline">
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
          <h1>{lastPostDate.toLocaleDateString()}</h1>
        </div>
      </div>
    </P5Border>
  );
}
