export const PROJECT_CATEGORIES = [
  "All",
  "Backend",
  "AI / Machine Learning",
  "Web Development",
  "Mobile Development",
  "Research",
  "Uncategorised",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

/**
 * Curated featured repository names (ordered by priority) for the homepage.
 * Only non-fork, non-archived repositories with meaningful content are shown.
 */
export const FEATURED_REPOSITORY_NAMES: string[] = [
  "EduFlow",
  "resumatch",
  "SaaS-Grade-prediction-module",
  "peft-low-resource-reproduction",
];

/**
 * Optional mapping for genuine project screenshots placed in /public/images/projects/.
 * Leave empty unless real project screenshots are supplied; never fabricate fake UI screenshots.
 */
export const PROJECT_PREVIEW_OVERRIDES: Record<string, string> = {};
