"use client";

import {
  createContext,
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  useContext,
  useState,
} from "react";

export enum View {
  Home = "Home",
  Survey = "Survey",
}

const ViewContext = createContext<
  [View, Dispatch<SetStateAction<View>>] | null
>(null);

export default function ViewProvider({ children }: PropsWithChildren<object>) {
  const viewState = useState(View.Survey);

  return <ViewContext value={viewState}>{children}</ViewContext>;
}

export function useViewContext() {
  const viewContext = useContext(ViewContext);

  if (!viewContext)
    throw new Error("View Context can only be used under a View Provider");

  return viewContext;
}
