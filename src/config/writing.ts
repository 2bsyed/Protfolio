export const WRITING_CATEGORIES = [
  "All",
  "Agentic AI",
  "Machine Learning",
  "AI Optimization",
  "Backend Engineering",
  "Software Architecture",
  "Cybersecurity",
  "Research Reproduction",
] as const;

export type WritingCategory = (typeof WRITING_CATEGORIES)[number];

export interface WritingArticle {
  slug: string;
  title: string;
  summary: string;
  category: Exclude<WritingCategory, "All">;
  date: string;
  readingTime: string;
  isTemplate: boolean;
  content: string;
  citations?: string[];
}
