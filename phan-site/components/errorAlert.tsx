import { cn } from "@/utilities/cn";
import { P5Border } from "./p5Border";

interface Props extends React.ComponentPropsWithoutRef<"div"> {
  errorMsg: string;
}

export function ErrorAlert({ errorMsg, className, ...props }: Props) {
  return (
    <P5Border className="bg-p5-red w-full">
      <div
        className={cn(
          "flex flex-row items-center justify-center bg-p5-black gap-5 px-4",
          className,
        )}
        {...props}
      >
        <p className="font-bangers text-6xl text-stroke-red-bold text-p5-black">
          !
        </p>
        <p className="text-p5-red text-lg">{errorMsg}</p>
      </div>
    </P5Border>
  );
}
