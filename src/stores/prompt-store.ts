"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockPrompts } from "@/data/mock-prompts";
import type { Prompt, PromptInput } from "@/types/prompt";

type PromptState = {
  prompts: Prompt[];
  isReady: boolean;
  setReady: (ready: boolean) => void;
  createPrompt: (input: PromptInput) => Prompt;
  updatePrompt: (id: string, input: PromptInput) => void;
  deletePrompt: (id: string) => void;
  duplicatePrompt: (id: string) => Prompt | undefined;
  toggleFavorite: (id: string) => void;
  recordUse: (id: string) => void;
  resetLibrary: () => void;
};

export const usePromptStore = create<PromptState>()(
  persist(
    (set, get) => ({
      prompts: mockPrompts,
      isReady: false,
      setReady: (isReady) => set({ isReady }),
      createPrompt: (input) => {
        const now = new Date().toISOString();
        const prompt: Prompt = {
          ...input,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now,
          usageCount: 0,
        };
        set((state) => ({ prompts: [prompt, ...state.prompts] }));
        return prompt;
      },
      updatePrompt: (id, input) =>
        set((state) => ({
          prompts: state.prompts.map((prompt) =>
            prompt.id === id
              ? { ...prompt, ...input, updatedAt: new Date().toISOString() }
              : prompt,
          ),
        })),
      deletePrompt: (id) =>
        set((state) => ({
          prompts: state.prompts.filter((prompt) => prompt.id !== id),
        })),
      duplicatePrompt: (id) => {
        const source = get().prompts.find((prompt) => prompt.id === id);
        if (!source) return undefined;
        const now = new Date().toISOString();
        const duplicate = {
          ...source,
          id: crypto.randomUUID(),
          title: `${source.title} (Copy)`,
          createdAt: now,
          updatedAt: now,
          lastUsedAt: undefined,
          usageCount: 0,
        };
        set((state) => ({ prompts: [duplicate, ...state.prompts] }));
        return duplicate;
      },
      toggleFavorite: (id) =>
        set((state) => ({
          prompts: state.prompts.map((prompt) =>
            prompt.id === id ? { ...prompt, favorite: !prompt.favorite } : prompt,
          ),
        })),
      recordUse: (id) =>
        set((state) => ({
          prompts: state.prompts.map((prompt) =>
            prompt.id === id
              ? {
                  ...prompt,
                  lastUsedAt: new Date().toISOString(),
                  usageCount: prompt.usageCount + 1,
                }
              : prompt,
          ),
        })),
      resetLibrary: () => set({ prompts: mockPrompts }),
    }),
    {
      name: "promptdock-library",
      partialize: (state) => ({ prompts: state.prompts }),
      skipHydration: true,
      onRehydrateStorage: () => (state) => state?.setReady(true),
    },
  ),
);
