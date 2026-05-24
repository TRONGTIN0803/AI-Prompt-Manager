"use client";

import { ArrowRight, FolderKanban } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { usePromptStore } from "@/stores/prompt-store";
import { categories } from "@/types/prompt";

export default function CategoriesPage() {
  const prompts = usePromptStore((state) => state.prompts);

  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Categories"
        description="A structured view of your reusable knowledge and AI workflow coverage."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => {
          const entries = prompts.filter((prompt) => prompt.category === category);
          const uses = entries.reduce((total, prompt) => total + prompt.usageCount, 0);
          return (
            <section
              key={category}
              className="rounded-2xl border border-border bg-card p-5 transition hover:border-white/[0.14]"
            >
              <div className="flex items-start justify-between">
                <span className="rounded-xl border border-primary/15 bg-primary/10 p-2.5">
                  <FolderKanban className="size-5 text-[#a096ff]" />
                </span>
                <Badge>{entries.length} prompts</Badge>
              </div>
              <h2 className="mt-5 font-medium">{category}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{uses} total runs</p>
              <div className="mt-5 space-y-2">
                {entries.slice(0, 2).map((prompt) => (
                  <p key={prompt.id} className="truncate text-sm text-muted-foreground">
                    {prompt.title}
                  </p>
                ))}
                {!entries.length ? (
                  <p className="text-sm text-muted-foreground">Ready for your first prompt</p>
                ) : null}
              </div>
              <Link
                href={`/prompts?category=${encodeURIComponent(category)}`}
                className="mt-5 inline-flex items-center gap-2 text-sm text-[#a79eff]"
              >
                Browse collection <ArrowRight className="size-4" />
              </Link>
            </section>
          );
        })}
      </div>
    </>
  );
}
