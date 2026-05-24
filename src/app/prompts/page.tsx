"use client";

import { Filter, Plus, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/prompts/empty-state";
import { PromptEditorDialog } from "@/components/prompts/prompt-editor-dialog";
import { PromptCard } from "@/components/prompts/prompt-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { usePromptStore } from "@/stores/prompt-store";
import { categories, type Category } from "@/types/prompt";

function PromptsLibrary() {
  const params = useSearchParams();
  const prompts = usePromptStore((state) => state.prompts);
  const ready = usePromptStore((state) => state.isReady);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">(() => {
    const requestedCategory = params.get("category");
    return categories.includes(requestedCategory as Category)
      ? (requestedCategory as Category)
      : "All";
  });
  const [tag, setTag] = useState("All");
  const [createOpen, setCreateOpen] = useState(false);
  const tags = useMemo(
    () => [...new Set(prompts.flatMap((prompt) => prompt.tags))].sort(),
    [prompts],
  );
  const filtered = prompts.filter((prompt) => {
    const term = query.toLowerCase();
    return (
      (!term ||
        `${prompt.title} ${prompt.content} ${prompt.tags.join(" ")}`
          .toLowerCase()
          .includes(term)) &&
      (category === "All" || prompt.category === category) &&
      (tag === "All" || prompt.tags.includes(tag))
    );
  });

  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="All prompts"
        description="Search, organize and reuse your most effective instructions."
        actions={
          <Button variant="primary" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" /> New prompt
          </Button>
        }
      />
      <section className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3.5 size-4 text-muted-foreground" />
          <Input
            className="border-transparent bg-white/[0.035] pl-10"
            placeholder="Filter your library..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <Filter className="hidden size-4 text-muted-foreground sm:block" />
          <select
            className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-[#10141d] px-3 text-sm text-foreground outline-none sm:w-40"
            value={category}
            onChange={(event) => setCategory(event.target.value as Category | "All")}
          >
            <option>All</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select
            className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-[#10141d] px-3 text-sm text-foreground outline-none sm:w-36"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
          >
            <option>All</option>
            {tags.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </section>
      {!ready ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => <Skeleton key={item} className="h-64" />)}
        </div>
      ) : filtered.length ? (
        <>
          <p className="mb-4 text-sm text-muted-foreground">{filtered.length} prompts found</p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} />)}
          </div>
        </>
      ) : (
        <EmptyState
          title="No matching prompts"
          body="Try another filter or create a reusable prompt for your next workflow."
          onCreate={() => setCreateOpen(true)}
        />
      )}
      <PromptEditorDialog open={createOpen} onOpenChange={setCreateOpen} />
    </>
  );
}

export default function PromptsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <PromptsLibrary />
    </Suspense>
  );
}
