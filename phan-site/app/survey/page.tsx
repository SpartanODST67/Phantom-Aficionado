"use client";

import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import P5Trapezoid from "@/assets/P5Trapezoid.svg";
import { useEffect, useState } from "react";
import { getQuestionData } from "@/utilities/apiRequests/getSurveyQuestion";
import { QuestionResponse } from "@/utilities/types";
import MainContent from "@/components/mainContent";
import NavButton from "@/components/navButton";

export default function SurveyView() {
  return (
    <div className="flex flex-1 relative w-screen h-screen overflow-hidden">
      <MainContent className="items-center justify-between pb-14 gap-14">
        <h1 className="text-p5-maroon font-header text-4xl text-stroke-black">
          Questionnaire
        </h1>
        <QuestionBox />
        <Nav />
      </MainContent>
      <P5Trapezoid className="absolute top-0 -left-10 rotate-170 w-[150vw] aspect-2/1" />
      <P5TriangleRight className="absolute -bottom-5 -right-20 w-[150vw] aspect-2/1 -rotate-10" />
    </div>
  );
}

function QuestionBox() {
  const [isError, setIsError] = useState<boolean>(false);
  const [questionData, setQuestionData] = useState<QuestionResponse | null>(
    null,
  );

  useEffect(() => {
    setIsError(false);
    setQuestionData(null);
    getQuestionData()
      .then((r) => setQuestionData(r))
      .catch(() => setIsError(true));
  }, []);

  if (isError) {
    return (
      <h1>Failed to fetch survey questionnaire. Please try again later.</h1>
    );
  }

  if (questionData) {
    const yesPercent =
      (questionData.yesCount / questionData.totalAnswers) * 100;
    return (
      <>
        <Question {...questionData} />
        <YesPercentage percentage={yesPercent} />
        <PercentageBar percentage={75} />
        <SampleResponse />
        <ResponseInput />
      </>
    );
  }

  return <h1>Loading...</h1>;
}

function Question({ question, highlightedWords }: Readonly<QuestionResponse>) {
  const regex = new RegExp(
    `(${highlightedWords.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi",
  );

  const parts = question.split(regex);

  return (
    <div className="flex flex-row text-stroke-black text-center font-header text-2xl justify-center">
      <span className="font-bangers text-6xl text-p5-maroon">Q</span>
      <h1>
        {parts.map((p, i) => {
          const isHighlighted = highlightedWords.some(
            (w) => w.toLowerCase() === p.toLowerCase(),
          );

          return isHighlighted ? (
            <span key={`${p}-${i}`} className="text-p5-maroon">
              {p}
            </span>
          ) : (
            p
          );
        })}
      </h1>
    </div>
  );
}

function YesPercentage({ percentage }: Readonly<{ percentage: number }>) {
  return (
    <div className="flex flex-row gap-3 border-b border-b-p5-maroon">
      <h1 className="flex flex-col justify-end pb-1 text-p5-maroon font-bangers text-4xl">
        A
      </h1>
      <h1 className="percentage-gradient">
        <span className="font-bangers text-4xl">YES </span>
        <span className="font-bold text-8xl">{percentage.toFixed(1)}</span>
        <span className="font-bold text-6xl">%</span>
      </h1>
    </div>
  );
}

function PercentageBar({ percentage }: Readonly<{ percentage: number }>) {
  return (
    <div className="relative flex justify-center w-[75%] h-8 -gap-2">
      <div className="w-full h-full border-4 border-white -skew-5 rotate-3">
        <div className="absolute top-0 bottom-0 left-0 right-0 -z-1 w-full h-full bg-p5-black opacity-75" />
        <div
          className="bg-p5-red h-full"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
      <p className="absolute -left-2.5 -bottom-5 font-bangers text-2xl text-stroke-black">
        YES
      </p>
      <p className="absolute -right-2.5 -bottom-2.5 font-bangers text-2xl text-stroke-black">
        NO
      </p>
    </div>
  );
}

function SampleResponse() {
  return <p className="text-white text-stroke-p5-maroon text-xl">Response</p>;
}

function ResponseInput() {
  return (
    <div className="bg-white p-1.5 skew-[-2.5deg]">
      <div className="skew-[2.5deg]">
        <textarea
          className="text-white bg-black"
          placeholder="Enter your response here..."
        />
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="flex flex-row w-full justify-center gap-2">
      <NavButton className="w-[30%]" href="/">
        Home
      </NavButton>
      <NavButton className="w-[30%]" href="/">
        Forum
      </NavButton>
    </div>
  );
}
