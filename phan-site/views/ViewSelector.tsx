"use client";

import { useViewContext, View } from "@/Providers/viewProvider";
import { useMemo } from "react";
import HomeView from "./home";

export default function ActiveView() {
  const [view] = useViewContext();

  let curView = useMemo(() => {
    switch (view) {
      default:
      case View.Home:
        return <HomeView />;
    }
  }, [view]);

  return curView;
}
