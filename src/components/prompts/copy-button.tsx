"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { usePromptStore } from "@/stores/prompt-store";

export function CopyButton({
  id,
  content,
  label = false,
}: {
  id: string;
  content: string;
  label?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const recordUse = usePromptStore((state) => state.recordUse);

  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      recordUse(id);
      setCopied(true);
      toast.success("Prompt copied to clipboard");
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      toast.error("Clipboard access was blocked");
    }
  }

  return (
    <Button variant={label ? "primary" : "ghost"} size={label ? "default" : "icon"} onClick={copy}>
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {label ? (copied ? "Copied" : "Copy prompt") : <span className="sr-only">Copy</span>}
    </Button>
  );
}
