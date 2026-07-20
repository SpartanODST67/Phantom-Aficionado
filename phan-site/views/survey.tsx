import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import P5Trapezoid from "@/assets/P5Trapezoid.svg";

export default function SurveyView() {
  return (
    <div className="flex flex-1 relative w-screen h-screen overflow-hidden">
      <div className="flex flex-col flex-1 w-screen h-screen items-center justify-between pt-28 pb-14 z-1">
        <h1>Questionnaire</h1>
        <Question />
        <YesPercentage />
        <PercentageBar />
        <SampleResponse />
        <ResponseInput />
        <Nav />
      </div>
      <P5Trapezoid className="absolute top-0 -left-10 rotate-170 w-[150vw] aspect-2/1" />
      <P5TriangleRight className="absolute -bottom-5 -right-20 w-[150vw] aspect-2/1 -rotate-10" />
    </div>
  );
}

function Question() {
  return <h1>Question!</h1>;
}

function YesPercentage() {
  return <h1>A</h1>;
}

function PercentageBar() {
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
