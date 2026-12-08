export interface AcademicProjectLink {
  title: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  degreeShort: string;
  universityShort: string;
  period: string;
  status: string;
  cgpa: string;
  location: string;
  academicProjects: AcademicProjectLink[];
  coursework: string[];
  achievements: string[];
  certificates: { title: string; issuer: string; date: string }[];
}

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: "diu-bsc-cse",
    institution: "Daffodil International University",
    degree: "BSc in Computer Science and Engineering",
    degreeShort: "BSc in CSE",
    universityShort: "Daffodil International",
    period: "May 2022 – May 2026",
    status: "Completed",
    cgpa: "3.59 / 4.00",
    location: "Bangladesh",
    academicProjects: [
      {
        title: "AI-Driven Network Traffic Anomaly Detection",
        summary:
          "Final-year research project using the CSE-CIC-IDS2018 dataset.",
        href: "/research/network-traffic-anomaly-detection",
        ctaLabel: "Read More →",
      },
      {
        title: "Chemical-Formula-Parser",
        summary:
          "Lexical analyzer and context-free grammar parser using Flex, Yacc/Bison, and C++.",
        href: "/projects/Chemical-Formula-Parser",
        ctaLabel: "View Project →",
      },
      {
        title: "solar-ufo",
        summary:
          "Modular C++17 2D graphics engine using OpenGL, OpenAL, and custom rasterizers.",
        href: "/projects/solar-ufo",
        ctaLabel: "View Project →",
      },
    ],
    coursework: [],
    achievements: [],
    certificates: [],
  },
];
