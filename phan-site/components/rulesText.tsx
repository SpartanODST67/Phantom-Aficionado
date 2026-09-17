import { cn } from "@/utilities/cn";
import { P5Border } from "./p5Border";
import { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import Button from "./button";

export function RulesLink({
  className,
  setModalOpen,
}: Readonly<{
  className?: string | undefined;
  setModalOpen?: Dispatch<SetStateAction<boolean>>;
}>) {
  if (setModalOpen)
    return (
      <Button onClick={() => setModalOpen(true)} className={className}>
        Rules
      </Button>
    );

  return (
    <Link
      href="/?rulesOpen=true"
      className={cn("text-cyan-400 font-bold uppercase underline", className)}
    >
      rules
    </Link>
  );
}

export function RulesModal({
  setIsOpen,
}: {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div
      className="absolute flex h-[75vh] w-full items-center justify-center z-10"
      onClick={() => setIsOpen(false)}
    >
      <P5Border className="h-full w-[85%] overflow-hidden md:h-128 md:max-w-4xl">
        <div
          className="flex h-[calc(100%-0.2rem)] min-h-0 w-full flex-col bg-p5-black p-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex shrink-0 flex-row justify-between">
            <h1 className="text-2xl font-bold percentage-gradient">Rules</h1>
            <button
              className="font-bangers text-xl"
              onClick={() => setIsOpen(false)}
            >
              X
            </button>
          </div>
          <ol className="min-h-0 flex-1 list-[upper-roman] list-outside overflow-y-auto pl-8 pr-2">
            <li>
              <b>Keep things confidential.</b>
              <br />
              Protect your privacy and the privacy of others. Don't share
              identifying or private information.
            </li>

            <li>
              <b>Keep things kind.</b>
              <br />
              Debate ideas, not people. Harassment, bullying, threats, and
              personal attacks aren't welcome.
            </li>

            <li>
              <b>Keep things safe for work.</b>
              <br />
              Don't post excessively sexual, graphic, or otherwise inappropriate
              content.
            </li>

            <li>
              <b>Keep things on topic.</b>
              <br />
              Keep discussions focused on Persona, JRPGs, and video games.
            </li>

            <li>
              <b>Keep things spoiler-free.</b>
              <br />
              Mark major story spoilers by heading your topic or post with{" "}
              {"[SPOILER]"} and give others a chance to experience the game for
              themselves.
            </li>

            <li>
              <b>Keep things original.</b>
              <br />
              Don't spam, advertise excessively, or distribute pirated/leaked
              content.
            </li>

            <li>
              <b>Keep things fair.</b>
              <br />
              Don't impersonate other users, evade bans, exploit the site, or
              deliberately disrupt the community.
            </li>

            <li>
              <b>Keep things respectful.</b>
              <br />
              Follow moderator instructions and use common sense when
              participating in the forum.
            </li>
          </ol>
        </div>
      </P5Border>
    </div>
  );
}
