"use client";

import { useCallback, useEffect, useState } from "react";
import { getQuestionData } from "@/utilities/apiRequests/getSurveyQuestion";
import { SurveyQuestion } from "@/utilities/types";
import MainContent from "@/components/mainContent";
import NavButton from "@/components/navButton";
import { P5Border } from "@/components/p5Border";
import { BackgroundAlternative } from "@/components/p5Background";
import Button from "@/components/button";
import { answerSurvey } from "@/utilities/apiRequests/answerSurvey";
import { getSurveyComments } from "@/utilities/apiRequests/getSurveyComments";

export default function SurveyView() {
  return (
    <div className="flex flex-1 relative w-screen h-screen overflow-hidden">
      <MainContent className="items-center justify-between my-20">
        <h1 className="text-p5-maroon font-header text-4xl text-stroke-black">
          Questionnaire
        </h1>
        <QuestionBox />
        <Nav />
      </MainContent>
      <BackgroundAlternative />
    </div>
  );
}

function QuestionBox() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const [questionData, setQuestionData] = useState<SurveyQuestion | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setIsError(false);
    setQuestionData(null);
    getQuestionData()
      .then((r) => setQuestionData(r))
      .catch(() => setIsError(true))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <h1>Loading...</h1>;

  if (isError) {
    return (
      <h1>Failed to fetch survey questionnaire. Please try again later.</h1>
    );
  }

  if (questionData) {
    const yesPercent =
      questionData.totalAnswers === 0
        ? 0
        : (questionData.yesCount / questionData.totalAnswers) * 100;
    return (
      <>
        <Question {...questionData} />
        <YesPercentage percentage={yesPercent} />
        <PercentageBar percentage={yesPercent} />
        <SampleResponse questionId={questionData.questionId} />
        <ResponseInput questionId={questionData.questionId} />
      </>
    );
  }

  return <h1>Failed to find survey question.</h1>;
}

function Question({ question, highlightedWords }: Readonly<SurveyQuestion>) {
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
    <div className="relative flex justify-center w-[75%] h-10 -gap-2">
      <P5Border offset={25}>
        <div className="w-65 h-6 bg-p5-black" />
        <div
          className="bg-p5-red h-full"
          style={{
            width: `${percentage}%`,
          }}
        />
      </P5Border>
      <p className="absolute -left-2.5 -bottom-5 font-bangers text-3xl text-stroke-black">
        YES
      </p>
      <p className="absolute -right-2.5 -bottom-5 font-bangers text-3xl text-stroke-black">
        NO
      </p>
    </div>
  );
}

function SampleResponse({ questionId }: { questionId: number }) {
  const [messages, setMessages] = useState<
    { poster: string; comment: string }[] | null
  >(null);
  const [curMsg, setCurMsg] = useState<string | null>(null);

  useEffect(() => {
    getSurveyComments(questionId)
      .then((val) => setMessages(val))
      .catch((_) => console.error("Failed to fetch messages."));
  }, [questionId]);

  useEffect(() => {
    if (!messages) return;

    let timeout: NodeJS.Timeout;

    const randomizeMsg = () => {
      const { poster, comment } =
        messages[Math.floor(Math.random() * messages.length)];
      setCurMsg(`${poster}: ${comment}`);
      timeout = setTimeout(randomizeMsg, 5000);
    };

    randomizeMsg();

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [messages]);

  return <p className="text-white text-stroke-p5-maroon text-xl">{curMsg}</p>;
}

function ResponseInput({ questionId }: { questionId: number }) {
  const [comment, setComment] = useState("");
  const [response, setResponse] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);

  const submit = useCallback(() => {
    if (!questionId || response === null) return;
    setIsSubmitting(true);

    answerSurvey(questionId, response, comment.length == 0 ? null : comment)
      .then((_) => window.location.reload())
      .catch((_) => setIsError(true));
  }, [questionId, comment, response]);

  if (isError)
    return (
      <div>
        Something went wrong submitting your response. Please try again later.
      </div>
    );

  if (isSubmitting) return <div>Submitting...</div>;

  return (
    <form
      className="flex flex-col gap-2 w-full items-center"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        submit();
      }}
    >
      <P5Border>
        <textarea
          className="text-white bg-black"
          placeholder="Enter your response here..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </P5Border>
      <div className="flex flex-row justify-between px-2 gap-5">
        <div className="flex flex-row gap-1">
          <input
            type="checkbox"
            checked={response !== null && response === true}
            onChange={(_) => setResponse(true)}
          />
          <p className="font-bangers text-2xl text-stroke-black">Yes</p>
        </div>
        <div className="flex flex-row gap-1">
          <input
            type="checkbox"
            checked={response !== null && response === false}
            onChange={(_) => setResponse(false)}
          />
          <p className="font-bangers text-2xl text-stroke-black">No</p>
        </div>
      </div>
      <Button type="submit">Submit</Button>
    </form>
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
