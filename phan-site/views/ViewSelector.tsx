"use client";

import { useViewContext, View } from "@/Providers/viewProvider";
import { useMemo } from "react";
import HomeView from "./home";
import SurveyView from "./survey";

export default function ActiveView() {
  const [view] = useViewContext();

  let curView = useMemo(() => {
    switch (view) {
      default:
      case View.Home:
        return <HomeView />;
      case View.Survey:
        return <SurveyView />;
    }
  }, [view]);

  return curView;
}
