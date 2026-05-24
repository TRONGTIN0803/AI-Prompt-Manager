"use client";

import { motion } from "framer-motion";
import { CopyPlus, Heart, MoreHorizontal, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRelativeDate } from "@/lib/utils";
import { usePromptStore } from "@/stores/prompt-store";
import type { Prompt } from "@/types/prompt";
import { CopyButton } from "./copy-button";

export function PromptCard({ prompt, compact = false }: { prompt: Prompt; compact?: boolean }) {
  const toggleFavorite = usePromptStore((state) => state.toggleFavorite);
  const duplicatePrompt = usePromptStore((state) => state.duplicatePrompt);
  const deletePrompt = usePromptStore((state) => state.deletePrompt);
  const [actionsOpen, setActionsOpen] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-colors hover:border-white/[0.14] hover:bg-[#10141e]"
    >
      <div className="flex items-start justify-between gap-2">
        <Badge className="text-[#afa8ff]">{prompt.category}</Badge>
        <div className="flex items-center">
          <Button
            size="icon"
            variant="ghost"
            aria-label={prompt.favorite ? "Remove favorite" : "Add favorite"}
            onClick={() => toggleFavorite(prompt.id)}
          >
            <Heart
              className={`size-4 ${prompt.favorite ? "fill-[#ff7198] text-[#ff7198]" : ""}`}
            />
          </Button>
          <CopyButton id={prompt.id} content={prompt.content} />
          {!compact ? (
            <div className="relative">
              <Button
                size="icon"
                variant="ghost"
                aria-label="More actions"
                onClick={() => setActionsOpen(!actionsOpen)}
              >
                <MoreHorizontal className="size-4" />
              </Button>
              {actionsOpen ? (
                <div className="absolute right-0 top-10 z-10 w-40 rounded-xl border border-border bg-[#111520] p-1 shadow-xl">
                  <button
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    onClick={() => {
                      duplicatePrompt(prompt.id);
                      setActionsOpen(false);
                      toast.success("Prompt duplicated");
                    }}
                  >
                    <CopyPlus className="size-4" /> Duplicate
                  </button>
                  <button
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-300 hover:bg-red-500/10"
                    onClick={() => {
                      deletePrompt(prompt.id);
                      setActionsOpen(false);
                      toast.success("Prompt deleted");
                    }}
                  >
                    <Trash2 className="size-4" /> Delete
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <Link className="mt-4 block flex-1" href={`/prompts/${prompt.id}`}>
        <h3 className="font-medium tracking-tight text-foreground">{prompt.title}</h3>
        <p className={`mt-2 text-sm leading-6 text-muted-foreground ${compact ? "line-clamp-2" : "line-clamp-3"}`}>
          {prompt.content}
        </p>
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
        {prompt.tags.slice(0, compact ? 1 : 2).map((tag) => (
          <span key={tag} className="text-xs text-muted-foreground">
            #{tag}
          </span>
        ))}
        <span className="ml-auto text-[11px] text-muted-foreground">
          {formatRelativeDate(prompt.lastUsedAt)}
        </span>
      </div>
    </motion.article>
  );
}
