export interface ExperienceEntry {
  id: string;
  organization: string;
  date: string;
  categoryLabel: string;
  role: string;
  description: string;
  contributions: string[];
  tags: string[];
  projectLink?: {
    label: string;
    href: string;
  };
  isEditablePlaceholder?: boolean;
}

/**
 * Chronological professional & academic experience timeline (newest first).
 * Entries marked with isEditablePlaceholder preserve honest representation until
 * verified responsibilities and achievements are finalized.
 */
export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "booleanforce",
    organization: "Booleanforce",
    date: "October 2026",
    categoryLabel: "Professional experience",
    role: "Role Title — [Editable]",
    description:
      "[Editable verified contribution summary: document engineering responsibilities, systems built, and technical scope at Booleanforce.]",
    contributions: [],
    tags: ["Engineering", "[Editable Tag]"],
    projectLink: {
      label: "Explore Engineering Work",
      href: "/projects",
    },
    isEditablePlaceholder: true,
  },
  {
    id: "diu-student-project",
    organization: "Daffodil International University",
    date: "2025",
    categoryLabel: "Student project",
    role: "Student Project — [Project Name Editable]",
    description:
      "[Editable project summary: outline core responsibilities, system architecture, and technical contribution completed during BSc in Computer Science and Engineering at Daffodil International University.]",
    contributions: [],
    tags: ["Academic Project", "[Editable Stack]"],
    projectLink: {
      label: "View Supporting Project",
      href: "/projects",
    },
    isEditablePlaceholder: true,
  },
];
