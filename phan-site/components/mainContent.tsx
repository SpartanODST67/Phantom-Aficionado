import { cn } from "@/utilities/cn";
import { ComponentPropsWithRef } from "react";

export default function MainContent({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col flex-1 w-full h-full mt-28 z-1 mx-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
