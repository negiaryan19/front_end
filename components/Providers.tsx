"use client";

import { ReactNode } from "react";
import { SearchProvider } from "@/contexts/SearchContext";

export default function Providers({ children }: { children: ReactNode }) {
  return <SearchProvider>{children}</SearchProvider>;
}
