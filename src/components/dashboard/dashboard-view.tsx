"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Blocks, Copy, FolderKanban, Heart, Sparkles } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { PromptCard } from "@/components/prompts/prompt-card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePromptStore } from "@/stores/prompt-store";
import { categories } from "@/types/prompt";

export function DashboardView() {
  const prompts = usePromptStore((state) => state.prompts);
  const ready = usePromptStore((state) => state.isReady);
  const favorites = prompts.filter((prompt) => prompt.favorite);
  const recentlyUsed = [...prompts]
    .filter((prompt) => prompt.lastUsedAt)
    .sort((a, b) => (b.lastUsedAt ?? "").localeCompare(a.lastUsedAt ?? ""))
    .slice(0, 3);
  const totalRuns = prompts.reduce((total, prompt) => total + prompt.usageCount, 0);
  const stats = [
    { label: "Saved prompts", value: prompts.length, icon: Blocks, tone: "text-[#958bff]" },
    { label: "Favorites", value: favorites.length, icon: Heart, tone: "text-[#ff7198]" },
    { label: "Categories", value: categories.length, icon: FolderKanban, tone: "text-[#42d7b5]" },
    { label: "Prompt runs", value: totalRuns, icon: Copy, tone: "text-[#57b6ff]" },
  ];

  if (!ready) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24 w-full" />
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-28" />)}
        </div>
        <Skeleton className="h-80" />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Good evening, power user."
        description="Your prompt workspace is ready. Find a proven workflow or create the next reusable instruction."
      />
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="subtle-grid relative mb-6 overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-r from-primary/[0.12] to-card p-6 sm:p-7"
      >
        <Sparkles className="absolute right-7 top-7 size-7 text-primary/35" />
        <p className="text-sm text-[#b2aaff]">Workflow spotlight</p>
        <h2 className="mt-2 max-w-lg text-xl font-medium tracking-tight">
          Turn repeatable thinking into reliable AI workflows.
        </h2>
        <Link href="/prompts" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#b5afff]">
          Explore library <ArrowUpRight className="size-4" />
        </Link>
      </motion.section>
      <section className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tone }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              {label} <Icon className={`size-4 ${tone}`} />
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
          </motion.div>
        ))}
      </section>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium">Recently used</h2>
            <Link className="text-sm text-muted-foreground hover:text-foreground" href="/prompts">
              View all
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            {recentlyUsed.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} compact />)}
          </div>
        </section>
        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 font-medium">Categories</h2>
            <div className="space-y-3">
              {categories.map((category) => {
                const count = prompts.filter((prompt) => prompt.category === category).length;
                return (
                  <div key={category} className="flex items-center gap-3 text-sm">
                    <span className="flex-1 text-muted-foreground">{category}</span>
                    <div className="h-1.5 w-20 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.max((count / prompts.length) * 100, 9)}%` }}
                      />
                    </div>
                    <span className="w-5 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </section>
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium">Favorites</h2>
              <Link className="text-sm text-muted-foreground hover:text-foreground" href="/favorites">
                View
              </Link>
            </div>
            {favorites[0] ? <PromptCard prompt={favorites[0]} compact /> : null}
          </section>
        </div>
      </div>
    </>
  );
}
