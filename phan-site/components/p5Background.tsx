import P5TriangleRight from "@/assets/P5TriangleRight.svg";
import P5Trapezoid from "@/assets/P5Trapezoid.svg";

export function Background() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none ">
      <P5TriangleRight className="absolute top-[-5%] right-[-7.25%] h-[50%] w-[150%] -skew-5" />
      <P5TriangleRight className="absolute bottom-[-5%] right-[-7.25%] h-[65%] w-[150%] rotate-190" />
    </div>
  );
}

export function BackgroundAlternative() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none ">
      <P5Trapezoid className="absolute top-[0%] left-[-20%] rotate-170 h-[40%] w-[150vw]" />
      <P5TriangleRight className="absolute bottom-[-2.5%] right-[-10%] h-[40%] w-[150vw] -rotate-10" />
    </div>
  );
}
