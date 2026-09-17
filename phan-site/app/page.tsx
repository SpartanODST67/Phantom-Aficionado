"use client";

import MainContent from "@/components/mainContent";
import {
  ForumButton,
  ProfileButton,
  SurveyButton,
} from "@/components/navButton";
import { Background } from "@/components/p5Background";
import { RulesLink, RulesModal } from "@/components/rulesText";
import { useSearchParams } from "next/navigation";
import { Dispatch, SetStateAction, Suspense, useState } from "react";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const params = useSearchParams();
  const rulesOpen = params.get("rulesOpen");
  const [rulesModalOpen, setRulesModalOpen] = useState(
    rulesOpen?.toLowerCase() === "true",
  );
  return (
    <div className="flex flex-1 relative w-full h-full overflow-hidden">
      <MainContent className="flex flex-col flex-1 w-full h-full mt-28 gap-8 z-1">
        <Header />
        <div className="flex flex-row md:flex-col-reverse md:justify-center md:items-center gap-8 md:gap-4 px-2">
          <Nav setRulesModalOpen={setRulesModalOpen} />
          <Greeting />
        </div>
        {rulesModalOpen && <RulesModal setIsOpen={setRulesModalOpen} />}
      </MainContent>
      <Background />
    </div>
  );
}

function Header() {
  return (
    <div className="flex flex-col items-center w-full text-4xl text-stroke-black xs:text-5xl md:text-6xl">
      <h1>
        <span className="text-p5-maroon font-header">Phantom</span>{" "}
        <span className="text-white text-center font-header">Thief</span>
      </h1>
      <h2 className="text-cyan-400 font-header text-center">Request Channel</h2>
    </div>
  );
}

function Greeting() {
  return (
    <div className="flex flex-col w-[66%] gap-2">
      <p className="text-lg text-center border-b-2 border-b-p5-maroon p-2">
        Welcome to the Phantom Thief Channel!
      </p>
      <p className="text-center">
        This is a fan site for those who support the Phantom Thieves of Hearts
        and wish for action!
      </p>
      <p className="text-xs opacity-25 text-center">
        I probably don&apos;t have to say this, but the Phantom Thieves
        don&apos;t actually exist, so don&apos;t use this forum in the same way
        the characters do in the game.
      </p>
    </div>
  );
}

function Nav({
  setRulesModalOpen,
}: {
  setRulesModalOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="flex flex-col md:flex-row w-[33%] gap-4 justify-center items-center">
      <ProfileButton />
      <ForumButton className="ml-8 md:ml-0" />
      <SurveyButton className="ml-1 md:ml-0" />
      <RulesLink
        setModalOpen={() => setRulesModalOpen(true)}
        className="ml-7 md:ml-0"
      />
    </div>
  );
}
