import { cn } from "@/utilities/cn";
import { ComponentPropsWithRef } from "react";

export default function MainContent({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={cn("flex flex-col flex-1 min-h-0 w-full z-1 mx-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}
