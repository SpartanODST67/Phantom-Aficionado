"use client";

import { PropsWithChildren } from "react";
import ViewProvider from "./viewProvider";

export default function RootProvider({ children }: PropsWithChildren<object>) {
  return <ViewProvider>{children}</ViewProvider>;
}
