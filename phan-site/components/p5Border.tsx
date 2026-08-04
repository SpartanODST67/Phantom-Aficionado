import { cn } from "@/utilities/cn";
import { PropsWithChildren, useState } from "react";

interface Props {
  className?: string;
}

export function P5Border({
  className,
  children,
}: Readonly<PropsWithChildren<Props>>) {
  return (
    <div className={cn(className, "bg-white p-1.5 skew-[-2.5deg]")}>
      <div className="skew-[2.5deg]">{children}</div>
    </div>
  );
}
