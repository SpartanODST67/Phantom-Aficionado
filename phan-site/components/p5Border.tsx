import { cn } from "@/utilities/cn";
import { PropsWithChildren } from "react";

interface Props {
  skew: number;
  className?: string;
}

export function P5Border({
  skew,
  className,
  children,
}: Readonly<PropsWithChildren<Props>>) {
  return (
    <div
      className={cn("bg-white p-1.5", className)}
      style={{
        transform: `skew(${-skew}deg, ${-skew}deg)`,
      }}
    >
      <div
        style={{
          transform: `skew(${skew}deg, ${skew}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
