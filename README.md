# PromptDock - AI Prompt Manager

A premium, local-first prompt workspace built with Next.js App Router, TypeScript,
Tailwind CSS, shadcn-style UI primitives, Framer Motion, and Zustand.

## Features

- Dashboard with activity metrics, recent prompts, favorites, and category coverage
- Prompt library with instant text, category, and tag filtering
- Create, edit, duplicate, favorite, delete, and one-click clipboard actions
- Prompt detail view with code-style formatting and metadata
- Command palette search with `Ctrl/Cmd + K`; new prompt shortcut with `Ctrl/Cmd + N`
- Responsive sidebar and mobile-first layouts
- Persisted local mock data, toasts, loading states, and empty states

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```text
src/
  app/             App Router pages and global styling
  components/      Layout, prompt features, and reusable UI primitives
  data/            Seed prompt library
  lib/             Shared utilities
  stores/          Zustand persisted application state
  types/           Product domain models
```

The state layer is isolated from UI concerns so API adapters, authentication,
cloud synchronization, and AI execution can be added without restructuring the
product interface.
