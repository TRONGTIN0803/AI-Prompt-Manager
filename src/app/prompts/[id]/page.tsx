"use client";

import { ArrowLeft, Calendar, CopyPlus, Heart, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/prompts/copy-button";
import { EmptyState } from "@/components/prompts/empty-state";
import { PromptEditorDialog } from "@/components/prompts/prompt-editor-dialog";
import { PromptRunner } from "@/components/prompts/prompt-runner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatRelativeDate } from "@/lib/utils";
import { usePromptStore } from "@/stores/prompt-store";

export default function PromptDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const prompts = usePromptStore((state) => state.prompts);
  const ready = usePromptStore((state) => state.isReady);
  const toggleFavorite = usePromptStore((state) => state.toggleFavorite);
  const duplicatePrompt = usePromptStore((state) => state.duplicatePrompt);
  const deletePrompt = usePromptStore((state) => state.deletePrompt);
  const [editOpen, setEditOpen] = useState(false);
  const prompt = prompts.find((entry) => entry.id === id);

  if (!ready) return <div className="h-80 animate-pulse rounded-2xl bg-white/[0.04]" />;
  if (!prompt) {
    return (
      <EmptyState
        title="Prompt not found"
        body="This prompt may have been removed from your local workspace."
      />
    );
  }

  return (
    <>
      <Link
        href="/prompts"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to prompts
      </Link>
      <div className="grid gap-6 xl:grid-cols-[1fr_290px]">
        <div className="space-y-6">
          <article className="overflow-hidden rounded-2xl border border-border bg-card">
            <header className="border-b border-border p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Badge className="mb-4 text-[#afa8ff]">{prompt.category}</Badge>
                  <h1 className="text-2xl font-semibold tracking-tight">{prompt.title}</h1>
                </div>
                <CopyButton id={prompt.id} content={prompt.content} label />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {prompt.tags.map((tag) => (
                  <Badge key={tag}>#{tag}</Badge>
                ))}
              </div>
            </header>
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-2 border-b border-border pb-4 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-[#ff6359]" />
                <span className="size-2 rounded-full bg-[#ffbf3e]" />
                <span className="size-2 rounded-full bg-[#38ce6f]" />
                <span className="ml-3">prompt.md</span>
              </div>
              <pre className="prompt-code mt-5 whitespace-pre-wrap break-words text-[13px] text-[#cfd5e8]">
                {prompt.content}
              </pre>
            </div>
          </article>
          <PromptRunner promptId={prompt.id} content={prompt.content} />
        </div>
        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-5 text-sm font-medium">Metadata</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Created</dt>
                <dd className="mt-1 flex items-center gap-2"><Calendar className="size-3.5" />{formatDate(prompt.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Updated</dt>
                <dd className="mt-1">{formatDate(prompt.updatedAt)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Activity</dt>
                <dd className="mt-1">{formatRelativeDate(prompt.lastUsedAt)} · {prompt.usageCount} runs</dd>
              </div>
            </dl>
          </section>
          <section className="space-y-2 rounded-2xl border border-border bg-card p-3">
            <Button className="w-full justify-start" onClick={() => setEditOpen(true)}>
              <Pencil className="size-4" /> Edit prompt
            </Button>
            <Button className="w-full justify-start" onClick={() => toggleFavorite(prompt.id)}>
              <Heart className={`size-4 ${prompt.favorite ? "fill-[#ff7198] text-[#ff7198]" : ""}`} />
              {prompt.favorite ? "Remove favorite" : "Add to favorites"}
            </Button>
            <Button
              className="w-full justify-start"
              onClick={() => {
                const copy = duplicatePrompt(prompt.id);
                if (copy) {
                  toast.success("Prompt duplicated");
                  router.push(`/prompts/${copy.id}`);
                }
              }}
            >
              <CopyPlus className="size-4" /> Duplicate
            </Button>
            <Button
              variant="danger"
              className="w-full justify-start"
              onClick={() => {
                deletePrompt(prompt.id);
                toast.success("Prompt deleted");
                router.push("/prompts");
              }}
            >
              <Trash2 className="size-4" /> Delete
            </Button>
          </section>
        </aside>
      </div>
      <PromptEditorDialog open={editOpen} onOpenChange={setEditOpen} prompt={prompt} />
    </>
  );
}
