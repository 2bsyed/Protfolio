export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Syed Abrar Fiaz",
  monogram: "SA.",
  role: "Computer Science Engineer & Aspiring Researcher",
  tagline: "SOFTWARE ENGINEERING / APPLIED AI / RESEARCH",
  description:
    "Personal portfolio and research profile of Syed Abrar Fiaz — Software Engineer, Backend Engineer, Applied AI & Machine Learning practitioner, and aspiring researcher.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://syedabrarfiaz.dev",
  portrait: {
    src: "/images/syed-abrar-fiaz.jpg",
    alt: "Portrait of Syed Abrar Fiaz",
  },
  github: {
    username: "2bsyed",
    profileUrl: "https://github.com/2bsyed",
  },
  cv: {
    // Configurable CV PDF filename stored under /public/cv/
    filename: process.env.NEXT_PUBLIC_CV_FILENAME || "Syed_Abrar_Fiaz_CV.pdf",
    directory: "cv",
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    emailPlaceholder: "[Email Address — To Be Provided]",
    linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    linkedinPlaceholder: "[LinkedIn Profile — To Be Provided]",
    scholarUrl: process.env.NEXT_PUBLIC_SCHOLAR_URL || "",
    scholarPlaceholder: "[Scholar Profile — To Be Provided]",
    orcidUrl: process.env.NEXT_PUBLIC_ORCID_URL || "",
    orcidPlaceholder: "[ORCID iD — To Be Provided]",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "/about" },
  { id: "research", label: "Research", href: "/research" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "education", label: "Education", href: "/education" },
  { id: "activities", label: "Activities", href: "/activities" },
  { id: "writing", label: "Writing", href: "/writing" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export function getCvPublicPath(): string {
  return `/${SITE_CONFIG.cv.directory}/${SITE_CONFIG.cv.filename}`;
}
