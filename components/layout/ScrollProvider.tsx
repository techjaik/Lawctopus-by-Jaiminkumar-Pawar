"use client";

import { useLenis } from "@/hooks/useLenis";
import { ReactNode } from "react";

export default function ScrollProvider({ children }: { children: ReactNode }) {
  useLenis();
  return <>{children}</>;
}
