"use client";

import { Cloud, Database, RotateCcw, Shield, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { usePromptStore } from "@/stores/prompt-store";

const roadmap = [
  { name: "Cloud sync", detail: "Persist libraries across devices", icon: Cloud },
  { name: "Authentication", detail: "Team-ready workspace identity", icon: Shield },
  { name: "Database", detail: "Versioned prompt collections", icon: Database },
  { name: "AI integration", detail: "Run and evaluate prompts in-app", icon: Sparkles },
];

export default function SettingsPage() {
  const resetLibrary = usePromptStore((state) => state.resetLibrary);

  return (
    <>
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        description="Local-first today, designed for secure collaboration and connected AI workflows tomorrow."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="font-medium">Integration roadmap</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Frontend boundaries are prepared for service adapters and user sessions.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {roadmap.map(({ name, detail, icon: Icon }) => (
              <div key={name} className="rounded-xl border border-border bg-white/[0.025] p-4">
                <Icon className="mb-4 size-5 text-[#948aff]" />
                <p className="text-sm font-medium">{name}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="h-fit rounded-2xl border border-border bg-card p-5">
          <h2 className="font-medium">Local data</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Prompts are currently stored in your browser with Zustand persistence.
          </p>
          <Button
            className="mt-6 w-full"
            onClick={() => {
              resetLibrary();
              toast.success("Sample library restored");
            }}
          >
            <RotateCcw className="size-4" /> Restore sample prompts
          </Button>
        </section>
      </div>
    </>
  );
}
