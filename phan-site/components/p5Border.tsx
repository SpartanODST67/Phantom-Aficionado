"use client";

import { cn } from "@/utilities/cn";
import { PropsWithChildren, useEffect, useMemo, useRef, useState } from "react";

interface Props {
  offset?: number;
  className?: string;
}

export function P5Border({
  offset = 65,
  className,
  children,
}: Readonly<PropsWithChildren<Props>>) {
  const innerRef = useRef<HTMLDivElement>(null);

  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!innerRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });

    observer.observe(innerRef.current);

    return () => observer.disconnect();
  }, []);

  const skew = useMemo(() => {
    if (!size.width || !size.height) return 0;

    return Math.atan(offset / size.width) * (180 / Math.PI) * 0.1;
  }, [size, offset]);

  return (
    <div
      className={cn("w-fit max-w-full bg-white p-1.5", className)}
      style={{
        transform: `skew(${-skew}deg, ${-skew}deg)`,
      }}
    >
      <div
        ref={innerRef}
        className="h-full min-h-0"
        style={{
          transform: `skew(${skew}deg, ${skew}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
