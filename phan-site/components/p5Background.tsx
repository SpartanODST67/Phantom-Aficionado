import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import P5Trapezoid from "@/assets/P5Trapezoid.svg";

export function Background() {
  return (
    <>
      <P5TriangleRight className="absolute -top-45 -right-30 w-[150vw] aspect-9/10 -skew-5" />
      <P5TriangleRight className="absolute -bottom-35 -right-20 w-[150vw] aspect-9/10 rotate-190" />
    </>
  );
}

export function BackgroundAlternative() {
  return (
    <>
      <P5Trapezoid className="absolute top-0 -left-10 rotate-170 w-[150vw] aspect-2/1" />
      <P5TriangleRight className="absolute -bottom-5 -right-20 w-[150vw] aspect-2/1 -rotate-10" />
    </>
  );
}
