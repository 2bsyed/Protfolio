export const ACTIVITY_CATEGORIES = [
  "Technical communities",
  "Hackathons",
  "Competitions",
  "University activities",
  "Volunteering",
  "Leadership",
  "Workshops",
  "Conferences",
] as const;

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];

export interface ActivityEntry {
  id: string;
  category: ActivityCategory;
  activity: string;
  organization: string;
  role: string;
  date: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
  link?: {
    label: string;
    href: string;
  };
}

/**
 * Add verified extracurricular activities here.
 * Empty entries and categories with zero entries are automatically hidden in the UI.
 */
export const ACTIVITIES_DATA: ActivityEntry[] = [];
