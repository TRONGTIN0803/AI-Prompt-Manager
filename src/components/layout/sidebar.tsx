"use client";

import {
  Blocks,
  ChevronRight,
  FolderKanban,
  Heart,
  LayoutDashboard,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "All Prompts", href: "/prompts", icon: Blocks },
  { label: "Favorites", href: "/favorites", icon: Heart },
  { label: "Categories", href: "/categories", icon: FolderKanban },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const sidebar = (
    <aside className="glass flex h-full w-[260px] flex-col border-r border-border p-4">
      <div className="flex items-center justify-between px-2 py-2">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
            <Sparkles className="size-5 text-white" />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-tight">PromptDock</span>
            <span className="block text-[11px] text-muted-foreground">AI workspace</span>
          </span>
        </Link>
        <button
          aria-label="Close navigation"
          className="p-2 text-muted-foreground lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <X className="size-5" />
        </button>
      </div>
      <p className="mb-3 mt-9 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Workspace
      </p>
      <nav className="space-y-1">
        {navigation.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "bg-white/[0.07] text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
              )}
            >
              <Icon className={cn("size-[18px]", active && "text-primary")} />
              {label}
              {active ? <ChevronRight className="ml-auto size-4 text-muted-foreground" /> : null}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl border border-primary/15 bg-primary/[0.08] p-4">
        <div className="mb-3 flex size-8 items-center justify-center rounded-lg bg-primary/15">
          <Sparkles className="size-4 text-[#aa9fff]" />
        </div>
        <p className="text-sm font-medium">Cloud sync ready</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Architecture prepared for teams and AI runs.
        </p>
      </div>
    </aside>
  );

  return (
    <>
      <div className="sticky top-0 hidden h-screen shrink-0 lg:block">{sidebar}</div>
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="h-full w-[280px]" onClick={(event) => event.stopPropagation()}>
            {sidebar}
          </div>
        </div>
      ) : null}
    </>
  );
}
