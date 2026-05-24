"use client";

import { CornerDownLeft, FileText, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { usePromptStore } from "@/stores/prompt-store";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const prompts = usePromptStore((state) => state.prompts);
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return prompts
      .filter((prompt) =>
        !needle
          ? true
          : `${prompt.title} ${prompt.content} ${prompt.tags.join(" ")} ${prompt.category}`
              .toLowerCase()
              .includes(needle),
      )
      .slice(0, 6);
  }, [prompts, query]);

  function changeOpen(nextOpen: boolean) {
    if (!nextOpen) setQuery("");
    onOpenChange(nextOpen);
  }

  function navigate(id: string) {
    changeOpen(false);
    router.push(`/prompts/${id}`);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={changeOpen}
      title="Search prompts"
      description="Jump to any saved instruction in your library."
      className="top-[38%] max-w-xl p-4"
    >
      <div className="relative">
        <Search className="absolute left-3.5 top-3.5 size-4 text-muted-foreground" />
        <Input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && results[0]) navigate(results[0].id);
          }}
          className="pl-10"
          placeholder="Search title, category, tags, or content..."
        />
      </div>
      <div className="mt-3 max-h-80 space-y-1 overflow-y-auto">
        {results.map((prompt) => (
          <button
            key={prompt.id}
            onClick={() => navigate(prompt.id)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-white/[0.055]"
          >
            <FileText className="size-4 text-primary" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm">{prompt.title}</span>
              <span className="block text-xs text-muted-foreground">{prompt.category}</span>
            </span>
            <CornerDownLeft className="size-3.5 text-muted-foreground" />
          </button>
        ))}
        {!results.length ? (
          <p className="px-3 py-8 text-center text-sm text-muted-foreground">
            No prompts match your search.
          </p>
        ) : null}
      </div>
      <div className="mt-3 border-t border-border px-2 pt-3 text-xs text-muted-foreground">
        Press <kbd className="mx-1 rounded border border-border px-1.5 py-0.5">Enter</kbd> to open
      </div>
    </Dialog>
  );
}
