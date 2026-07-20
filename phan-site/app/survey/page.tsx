"use client";

import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import P5Trapezoid from "@/assets/P5Trapezoid.svg";
import { useEffect, useState } from "react";
import { getQuestionData } from "@/utilities/apiRequests/getSurveyQuestion";
import { QuestionResponse } from "@/utilities/types";

export default function SurveyView() {
  return (
    <div className="flex flex-1 relative w-screen h-screen overflow-hidden">
      <div className="flex flex-col flex-1 w-screen h-screen items-center justify-between pt-28 pb-14 z-1">
        <h1>Questionnaire</h1>
        <QuestionBox />
        <Nav />
      </div>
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
    return <h1>Medjed moment</h1>;
  }

  if (questionData) {
    const yesPercent =
      (questionData.yesCount / questionData.totalAnswers) * 100;
    return (
      <>
        <Question question={questionData.question} />
        <YesPercentage percentage={yesPercent} />
        <PercentageBar percentage={yesPercent} />
        <SampleResponse />
        <ResponseInput />
      </>
    );
  }

  return <h1>Loading...</h1>;
}

function Question({ question }: Readonly<{ question: string }>) {
  return <h1>{question}</h1>;
}

function YesPercentage({ percentage }: Readonly<{ percentage: number }>) {
  return <h1>YES {`${percentage.toFixed(1)}`} %</h1>;
}

function PercentageBar({ percentage }: Readonly<{ percentage: number }>) {
  return <h1>Percentage</h1>;
}

function SampleResponse() {
  return <p>Response</p>;
}

function ResponseInput() {
  return <p>Response Input</p>;
}

function Nav() {
  return <p>Nav</p>;
}
