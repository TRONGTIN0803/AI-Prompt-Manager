"use client";

import { Heart } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/prompts/empty-state";
import { PromptCard } from "@/components/prompts/prompt-card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePromptStore } from "@/stores/prompt-store";

export default function FavoritesPage() {
  const prompts = usePromptStore((state) => state.prompts);
  const ready = usePromptStore((state) => state.isReady);
  const favorites = prompts.filter((prompt) => prompt.favorite);

  return (
    <>
      <PageHeader
        eyebrow="Pinned"
        title="Favorites"
        description="Keep the prompts you rely on most within a single click."
        actions={
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm">
            <Heart className="size-4 fill-[#ff7198] text-[#ff7198]" />
            {favorites.length} saved
          </div>
        }
      />
      {!ready ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => <Skeleton key={item} className="h-64" />)}
        </div>
      ) : favorites.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} />)}
        </div>
      ) : (
        <EmptyState
          title="No favorites yet"
          body="Favorite a prompt from your library to create a focused set of go-to workflows."
        />
      )}
    </>
  );
}
