"use client";

import { Check, ClipboardCopy, Play, RotateCcw, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import {
  countMissingVariables,
  extractPromptVariables,
  fillPromptTemplate,
} from "@/lib/prompt-template";
import { usePromptStore } from "@/stores/prompt-store";

export function PromptRunner({
  promptId,
  content,
}: {
  promptId: string;
  content: string;
}) {
  const recordUse = usePromptStore((state) => state.recordUse);
  const variables = useMemo(() => extractPromptVariables(content), [content]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const renderedPrompt = useMemo(
    () => fillPromptTemplate(content, values),
    [content, values],
  );
  const missingCount = countMissingVariables(variables, values);
  const hasVariables = variables.length > 0;

  async function copyRenderedPrompt() {
    try {
      await navigator.clipboard.writeText(renderedPrompt);
      recordUse(promptId);
      setCopied(true);
      toast.success(
        hasVariables ? "Filled prompt copied" : "Prompt copied to clipboard",
      );
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      toast.error("Clipboard access was blocked");
    }
  }

  function resetValues() {
    setValues({});
    setCopied(false);
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <WandSparkles className="size-4 text-[#a096ff]" />
            <h2 className="text-sm font-medium">Prompt runner</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {hasVariables
              ? `${variables.length} variables detected. Fill them to generate a ready-to-use prompt.`
              : "No variables detected. You can still copy this prompt from here."}
          </p>
        </div>
        {hasVariables ? (
          <span className="rounded-full border border-border bg-white/[0.035] px-2.5 py-1 text-[11px] text-muted-foreground">
            {missingCount === 0 ? "Ready" : `${missingCount} empty`}
          </span>
        ) : null}
      </div>

      {hasVariables ? (
        <div className="mt-5 space-y-3">
          {variables.map((variable) => (
            <label
              key={variable}
              className="block space-y-2 text-sm text-muted-foreground"
            >
              <span className="font-medium text-foreground">{variable}</span>
              <Textarea
                className="min-h-20 resize-y"
                value={values[variable] ?? ""}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    [variable]: event.target.value,
                  }))
                }
                placeholder={`Value for {{${variable}}}`}
              />
            </label>
          ))}
        </div>
      ) : null}

      <div className="mt-5 rounded-xl border border-border bg-[#090c13]">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs text-muted-foreground">
          <Play className="size-3.5 text-[#42d7b5]" />
          Preview
        </div>
        <pre className="prompt-code max-h-[360px] overflow-auto whitespace-pre-wrap break-words p-4 text-[13px] text-[#cfd5e8]">
          {renderedPrompt}
        </pre>
      </div>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {hasVariables ? (
          <Button type="button" onClick={resetValues}>
            <RotateCcw className="size-4" /> Reset
          </Button>
        ) : null}
        <Button type="button" variant="primary" onClick={copyRenderedPrompt}>
          {copied ? <Check className="size-4" /> : <ClipboardCopy className="size-4" />}
          {copied ? "Copied" : hasVariables ? "Copy filled prompt" : "Copy prompt"}
        </Button>
      </div>
    </section>
  );
}
