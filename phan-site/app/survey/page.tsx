"use client";

import { useEffect, useState } from "react";
import { getQuestionData } from "@/utilities/apiRequests/getSurveyQuestion";
import { SurveyQuestion } from "@/utilities/types";
import MainContent from "@/components/mainContent";
import { ForumButton, HomeButton } from "@/components/navButton";
import { P5Border } from "@/components/p5Border";
import { BackgroundAlternative } from "@/components/p5Background";
import Button from "@/components/button";
import { answerSurvey } from "@/utilities/apiRequests/answerSurvey";
import { getSurveyComments } from "@/utilities/apiRequests/getSurveyComments";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ErrorAlert } from "@/components/errorAlert";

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
  const questionQuery = useQuery({
    queryKey: ["survey-question"],
    queryFn: getQuestionData,
    staleTime: 24 * 60 * 60 * 1000,
  });

  if (questionQuery.status === "pending") return <h1>Loading...</h1>;

  if (questionQuery.status === "error") {
    return (
      <ErrorAlert errorMsg="Failed to fetch survey questionnaire. Please try again later." />
    );
  }

  const questionData = questionQuery.data;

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
    <div className="flex flex-row text-stroke-black text-center font-header text-2xl justify-center gap-2">
      <span className="font-bangers text-6xl text-p5-maroon">Q</span>
      <h1 className="sm:flex sm:w-full sm:items-center sm:gap-1">
        {parts.map((p, i) => {
          const isHighlighted = highlightedWords.some(
            (w) => w.toLowerCase() === p.toLowerCase(),
          );

          return isHighlighted ? (
            <span key={`${p}-${i}`} className="text-p5-maroon">
              {`${p}${i < parts.length - 1 ? " " : ""}`}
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
      <P5Border offset={25} className="w-full">
        <div className="flex items-start h-6 bg-p5-black">
          <div
            className="bg-p5-red h-full"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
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
  const [curMsg, setCurMsg] = useState<string | null>(null);

  const { data: messages } = useQuery({
    queryKey: ["survey-comments", questionId],
    queryFn: () => getSurveyComments(questionId),
    staleTime: 60 * 1000,
  });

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

  const mutation = useMutation({
    mutationFn: ({
      questionId,
      response,
      comment,
    }: {
      questionId: number;
      response: boolean;
      comment: string;
    }) => {
      return answerSurvey(
        questionId,
        response,
        comment.length == 0 ? null : comment,
      );
    },
  });

  useEffect(() => {
    if (mutation.status === "success") {
      window.location.reload();
      mutation.reset();
    }

    if (mutation.status === "error") {
      console.error("Failed to submit suvery response: ", mutation.error);
    }
  }, [mutation.status]);

  if (mutation.status === "error")
    return (
      <ErrorAlert errorMsg="Something went wrong submitting your response. Please try again later." />
    );

  if (mutation.status === "pending") return <div>Submitting...</div>;

  return (
    <form
      className="flex flex-col gap-2 w-full items-center"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (response === null) return;

        mutation.mutate({ questionId, response, comment });
      }}
    >
      <P5Border className="w-[65%] md:w-[50%] h-fit">
        <textarea
          className="text-white w-full min-h-10 h-20 max-h-30 bg-black p-2"
          placeholder="Enter your response here..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={100}
        />
      </P5Border>
      <div className="flex flex-row justify-between px-2 gap-5">
        <label className="flex flex-row gap-1 justify-center items-center">
          <input
            type="checkbox"
            className="p5-checkbox"
            checked={response !== null && response === true}
            onChange={() => setResponse(true)}
          />
          <p className="font-bangers text-2xl text-stroke-black">Yes</p>
        </label>
        <label className="flex flex-row gap-1 justify-center items-center">
          <input
            type="checkbox"
            className="p5-checkbox"
            checked={response !== null && response === false}
            onChange={() => setResponse(false)}
          />
          <p className="font-bangers text-2xl text-stroke-black">No</p>
        </label>
      </div>
      <Button type="submit" className="p-2.5" disabled={response === null}>
        Submit
      </Button>
    </form>
  );
}

function Nav() {
  return (
    <div className="flex flex-row w-full justify-center gap-2">
      <HomeButton />
      <ForumButton />
    </div>
  );
}
