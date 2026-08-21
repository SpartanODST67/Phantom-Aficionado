import { RulesLink } from "@/components/rulesText";
import { Topics } from "./TopicList";

export default function ForumView() {
  return (
    <>
      <Topics />
      <p className="text-xs opacity-75">
        We can&apos;t show every topic available unless we want to blow up your
        or our computers. If you don&apos;t see what you&apos;re looking for,
        search it up or make a new topic if you still can&apos;t find it. Make
        sure that you follow our <RulesLink className="opacity-100" /> when
        posting.
      </p>
    </>
  );
}
