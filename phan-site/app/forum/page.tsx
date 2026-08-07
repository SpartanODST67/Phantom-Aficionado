import { Topics } from "./TopicList";

export default function ForumView() {
  return (
    <>
      <Topics />
      <p className="text-xs opacity-75">
        We can't show every topic available unless we want to blow up your or
        our computers. If you don't see what you're looking for, search it up or
        make a new topic if you still can't find it. Make sure that you follow
        our{" "}
        <a className="text-cyan-400 underscore opacity-100" href="/">
          rules
        </a>{" "}
        when posting.
      </p>
    </>
  );
}
