"use client";

import { Bell, Menu, Plus, Search } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "./command-palette";
import { Sidebar } from "./sidebar";
import { PromptEditorDialog } from "@/components/prompts/prompt-editor-dialog";
import { StoreHydrator } from "./store-hydrator";

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") {
        event.preventDefault();
        setCreateOpen(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <StoreHydrator>
      <div className="flex min-h-screen">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <div className="min-w-0 flex-1">
          <header className="glass sticky top-0 z-30 flex h-[68px] items-center gap-3 border-b border-border px-4 sm:px-6 lg:px-8">
            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-10 min-w-0 max-w-md flex-1 items-center gap-3 rounded-xl border border-border bg-white/[0.025] px-3 text-sm text-muted-foreground transition hover:border-white/[0.14] hover:bg-white/[0.045]"
            >
              <Search className="size-4 shrink-0" />
              <span className="truncate">Search prompts...</span>
              <kbd className="ml-auto hidden rounded-md border border-border bg-white/[0.04] px-2 py-1 text-[11px] sm:block">
                Ctrl K
              </kbd>
            </button>
            <Button size="icon" variant="ghost" className="hidden sm:inline-flex" aria-label="Notifications">
              <Bell className="size-4" />
            </Button>
            <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="size-4" />
              <span className="hidden sm:inline">New prompt</span>
            </Button>
          </header>
          <main className="mx-auto max-w-[1280px] p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
      <PromptEditorDialog open={createOpen} onOpenChange={setCreateOpen} />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{ style: { background: "#111520", border: "1px solid rgba(255,255,255,.09)" } }}
      />
    </StoreHydrator>
  );
}
