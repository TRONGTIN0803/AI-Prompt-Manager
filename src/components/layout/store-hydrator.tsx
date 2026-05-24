"use client";

import { useEffect, type ReactNode } from "react";
import { usePromptStore } from "@/stores/prompt-store";

export function StoreHydrator({ children }: { children: ReactNode }) {
  useEffect(() => {
    void usePromptStore.persist.rehydrate();
  }, []);

  return children;
}
