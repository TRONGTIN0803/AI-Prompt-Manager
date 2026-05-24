"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { usePromptStore } from "@/stores/prompt-store";
import { categories, type Category, type Prompt, type PromptInput } from "@/types/prompt";

const emptyPrompt: PromptInput = {
  title: "",
  content: "",
  category: "Coding",
  tags: [],
  favorite: false,
};

export function PromptEditorDialog({
  open,
  onOpenChange,
  prompt,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prompt?: Prompt;
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={prompt ? "Edit prompt" : "Create a prompt"}
      description="Keep reusable instructions organized and ready to run."
    >
      <PromptForm key={`${prompt?.id ?? "new"}-${open}`} prompt={prompt} onClose={() => onOpenChange(false)} />
    </Dialog>
  );
}

function PromptForm({ prompt, onClose }: { prompt?: Prompt; onClose: () => void }) {
  const createPrompt = usePromptStore((state) => state.createPrompt);
  const updatePrompt = usePromptStore((state) => state.updatePrompt);
  const [form, setForm] = useState<PromptInput>(() =>
    prompt
      ? {
          title: prompt.title,
          content: prompt.content,
          category: prompt.category,
          tags: prompt.tags,
          favorite: prompt.favorite,
        }
      : emptyPrompt,
  );
  const [tags, setTags] = useState(() => prompt?.tags.join(", ") ?? "");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Add a title and prompt content first.");
      return;
    }
    const data = {
      ...form,
      title: form.title.trim(),
      content: form.content.trim(),
      tags: tags
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
    };
    if (prompt) {
      updatePrompt(prompt.id, data);
      toast.success("Prompt updated");
    } else {
      createPrompt(data);
      toast.success("Prompt saved to your library");
    }
    onClose();
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
        <label className="block space-y-2 text-sm text-muted-foreground">
          Title
          <Input
            autoFocus
            placeholder="e.g. API Error Diagnosis"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-2 text-sm text-muted-foreground">
            Category
            <select
              value={form.category}
              onChange={(event) =>
                setForm({ ...form, category: event.target.value as Category })
              }
              className="h-11 w-full rounded-xl border border-border bg-white/[0.035] px-3 text-sm text-foreground outline-none focus:border-primary/50"
            >
              {categories.map((category) => (
                <option key={category} className="bg-card">
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-2 text-sm text-muted-foreground">
            Tags
            <Input
              placeholder="react, research, reusable"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
            />
          </label>
        </div>
        <label className="block space-y-2 text-sm text-muted-foreground">
          Prompt content
          <Textarea
            className="prompt-code min-h-56"
            placeholder="Write your reusable prompt with {{variables}}..."
            value={form.content}
            onChange={(event) => setForm({ ...form, content: event.target.value })}
          />
        </label>
        <label className="flex items-center gap-3 rounded-xl border border-border bg-white/[0.025] p-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={form.favorite}
            onChange={(event) => setForm({ ...form, favorite: event.target.checked })}
            className="size-4 accent-[#7c6dff]"
          />
          Add to favorites
        </label>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {prompt ? "Save changes" : "Create prompt"}
          </Button>
        </div>
    </form>
  );
}
