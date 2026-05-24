export type Category =
  | "Coding"
  | "Copywriting"
  | "Social Media"
  | "AI Workflow"
  | "Productivity"
  | "Learning English";

export type Prompt = {
  id: string;
  title: string;
  content: string;
  category: Category;
  tags: string[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
  lastUsedAt?: string;
  usageCount: number;
};

export type PromptInput = Pick<
  Prompt,
  "title" | "content" | "category" | "tags" | "favorite"
>;

export const categories: Category[] = [
  "Coding",
  "Copywriting",
  "Social Media",
  "AI Workflow",
  "Productivity",
  "Learning English",
];
