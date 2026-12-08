import {
  FEATURED_REPOSITORY_NAMES,
  PROJECT_PREVIEW_OVERRIDES,
  type ProjectCategory,
} from "@/config/projects";
import { SITE_CONFIG } from "@/config/site";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  updated_at: string;
  pushed_at?: string;
  stargazers_count: number;
  forks_count: number;
  default_branch: string;
  fork: boolean;
  archived: boolean;
  html_url: string;
  homepage?: string | null;
  size?: number;
}

export interface ClassifiedRepo extends GitHubRepo {
  categories: Exclude<ProjectCategory, "All">[];
  previewImageUrl: string | null;
}

export interface RepositoryDetailBundle {
  repo: ClassifiedRepo;
  languages: string[];
  readme: string | null;
  readmeError: string | null;
  isFromFallback: boolean;
}

export interface RepositoriesResult {
  repos: ClassifiedRepo[];
  isFromFallback: boolean;
  notice?: string;
}

const GITHUB_API_BASE = "https://api.github.com";
const GITHUB_USERNAME = SITE_CONFIG.github.username;

/**
 * Authentic public repository snapshot for 2bsyed used strictly as an offline /
 * rate-limit resilience fallback when unauthenticated GitHub REST API quota is exceeded.
 */
const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1001,
    name: "EduFlow",
    full_name: "2bsyed/EduFlow",
    description:
      "Multi-tenant Institute & Coaching Management SaaS built with Next.js 16, FastAPI, PostgreSQL, and Docker",
    language: "TypeScript",
    topics: [
      "docker",
      "edtech",
      "fastapi",
      "multi-tenant",
      "nextjs",
      "postgresql",
      "saas",
      "typescript",
    ],
    updated_at: "2026-12-05T11:40:55Z",
    stargazers_count: 1,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/EduFlow",
  },
  {
    id: 1002,
    name: "resumatch",
    full_name: "2bsyed/resumatch",
    description:
      "AI-powered resume tailoring and ATS scoring platform using Next.js, Express, Gemini, ONNX transformers, and Supabase",
    language: "TypeScript",
    topics: [
      "ai",
      "ats",
      "express",
      "gemini",
      "nextjs",
      "resume-builder",
      "supabase",
      "typescript",
    ],
    updated_at: "2026-12-05T10:43:02Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/resumatch",
  },
  {
    id: 1003,
    name: "SaaS-Grade-prediction-module",
    full_name: "2bsyed/SaaS-Grade-prediction-module",
    description:
      "Containerized FastAPI + CatBoost microservice for student SGPA and academic risk prediction",
    language: "Python",
    topics: [
      "catboost",
      "docker",
      "edtech",
      "fastapi",
      "machine-learning",
      "pydantic",
      "python",
    ],
    updated_at: "2026-12-05T10:43:07Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/SaaS-Grade-prediction-module",
  },
  {
    id: 1004,
    name: "peft-low-resource-reproduction",
    full_name: "2bsyed/peft-low-resource-reproduction",
    description:
      "Reproducible study of LoRA, IA3, and LayerNorm/ReFT for low-resource text classification on AG News and Amazon Polarity",
    language: "Jupyter Notebook",
    topics: [
      "huggingface",
      "lora",
      "machine-learning",
      "nlp",
      "peft",
      "reproducibility",
    ],
    updated_at: "2026-12-05T10:48:18Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/peft-low-resource-reproduction",
  },
  {
    id: 1005,
    name: "Chemical-Formula-Parser",
    full_name: "2bsyed/Chemical-Formula-Parser",
    description:
      "Lexical analyzer and context-free grammar parser for chemical formulas using Flex, Yacc/Bison, and C++",
    language: "Python",
    topics: ["bison", "compiler", "cpp", "flex", "parser", "yacc"],
    updated_at: "2026-12-05T11:45:37Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/Chemical-Formula-Parser",
  },
  {
    id: 1006,
    name: "Quit",
    full_name: "2bsyed/Quit",
    description:
      "QuitQuest — Gamified habit-quitting RPG built with Flutter, Provider, Hive, and fl_chart",
    language: "Dart",
    topics: ["dart", "flutter", "gamification", "habit-tracker", "mobile-app"],
    updated_at: "2026-12-05T10:45:25Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/Quit",
  },
  {
    id: 1007,
    name: "Adhan",
    full_name: "2bsyed/Adhan",
    description:
      "Cross-platform Flutter Islamic companion app for prayer times, Qibla compass, Duas, and Adhan alerts using Riverpod and Hive",
    language: "Dart",
    topics: ["dart", "flutter", "hive", "mobile-app", "riverpod"],
    updated_at: "2026-12-05T10:45:20Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/Adhan",
  },
  {
    id: 1008,
    name: "betterhuman",
    full_name: "2bsyed/betterhuman",
    description:
      "Static editorial blog and newsletter platform built with Astro 6",
    language: "Astro",
    topics: ["astro", "blog", "newsletter", "static-site"],
    updated_at: "2026-12-05T10:45:29Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/betterhuman",
  },
  {
    id: 1009,
    name: "Protfolio",
    full_name: "2bsyed/Protfolio",
    description:
      "Personal developer portfolio built with Next.js 16, TypeScript, Tailwind CSS, and a FastAPI Gemini assistant",
    language: "TypeScript",
    topics: [
      "fastapi",
      "gemini",
      "nextjs",
      "portfolio",
      "tailwindcss",
      "typescript",
    ],
    updated_at: "2026-12-05T10:41:16Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/Protfolio",
  },
  {
    id: 1010,
    name: "solar-ufo",
    full_name: "2bsyed/solar-ufo",
    description:
      "Modular C++17 2D graphics engine and UFO space shooter using OpenGL, OpenAL, and custom DDA/Bresenham/Midpoint rasterizers",
    language: "C++",
    topics: [
      "computer-graphics",
      "cpp",
      "freeglut",
      "game-engine",
      "openal",
      "opengl",
    ],
    updated_at: "2026-12-05T10:44:15Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/solar-ufo",
  },
  {
    id: 1011,
    name: "Promodo-Timer",
    full_name: "2bsyed/Promodo-Timer",
    description:
      "Minimalist macOS menu bar Pomodoro focus timer built with SwiftUI & AppKit, featuring a floating PiP window and activity rings",
    language: "Swift",
    topics: ["appkit", "macos", "pomodoro", "productivity", "swift", "swiftui"],
    updated_at: "2026-12-05T10:44:11Z",
    stargazers_count: 1,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/Promodo-Timer",
  },
  {
    id: 1012,
    name: "neetcode-submissions",
    full_name: "2bsyed/neetcode-submissions",
    description: "My NeetCode.io problem submissions",
    language: "C++",
    topics: ["algorithms", "cpp", "dsa", "leetcode", "neetcode"],
    updated_at: "2026-12-05T10:45:39Z",
    stargazers_count: 0,
    forks_count: 0,
    default_branch: "main",
    fork: false,
    archived: false,
    html_url: "https://github.com/2bsyed/neetcode-submissions",
  },
];

function getGitHubHeaders(accept = "application/vnd.github+json"): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "syed-abrar-fiaz-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export function classifyRepository(
  repo: GitHubRepo
): Exclude<ProjectCategory, "All">[] {
  const topics = (repo.topics || []).map((t) => t.toLowerCase());
  const lang = (repo.language || "").toLowerCase();
  const desc = (repo.description || "").toLowerCase();
  const categories = new Set<Exclude<ProjectCategory, "All">>();

  const backendSignals = [
    "fastapi",
    "django",
    "express",
    "postgresql",
    "pgvector",
    "docker",
    "supabase",
    "multi-tenant",
    "saas",
    "pydantic",
    "backend",
    "api",
    "microservice",
    "compiler",
    "parser",
  ];
  if (
    topics.some((t) => backendSignals.includes(t)) ||
    backendSignals.some((s) => desc.includes(s)) ||
    lang === "php"
  ) {
    categories.add("Backend");
  }

  const aiSignals = [
    "ai",
    "machine-learning",
    "deep-learning",
    "nlp",
    "llm",
    "lora",
    "peft",
    "huggingface",
    "catboost",
    "xgboost",
    "pytorch",
    "gemini",
    "onnx",
    "agentic",
  ];
  if (
    topics.some((t) => aiSignals.includes(t)) ||
    aiSignals.some((s) => desc.includes(s)) ||
    lang === "jupyter notebook"
  ) {
    categories.add("AI / Machine Learning");
  }

  const webSignals = [
    "nextjs",
    "react",
    "astro",
    "tailwindcss",
    "static-site",
    "portfolio",
    "blog",
    "web",
    "html",
    "css",
  ];
  if (
    topics.some((t) => webSignals.includes(t)) ||
    lang === "astro" ||
    lang === "html"
  ) {
    categories.add("Web Development");
  }

  const mobileSignals = [
    "flutter",
    "dart",
    "mobile-app",
    "riverpod",
    "android",
    "ios",
    "swiftui",
  ];
  if (
    topics.some((t) => mobileSignals.includes(t)) ||
    lang === "dart" ||
    lang === "kotlin"
  ) {
    categories.add("Mobile Development");
  }

  const researchSignals = [
    "reproducibility",
    "research",
    "peft",
    "lora",
    "benchmark",
    "anomaly-detection",
    "cybersecurity",
    "ids",
    "compiler",
    "computer-graphics",
    "algorithms",
    "dsa",
  ];
  if (
    topics.some((t) => researchSignals.includes(t)) ||
    lang === "jupyter notebook"
  ) {
    categories.add("Research");
  }

  if (categories.size === 0) {
    categories.add("Uncategorised");
  }

  return Array.from(categories);
}

function enrichRepo(repo: GitHubRepo): ClassifiedRepo {
  return {
    ...repo,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    default_branch: repo.default_branch || "main",
    categories: classifyRepository(repo),
    previewImageUrl: PROJECT_PREVIEW_OVERRIDES[repo.name] ?? null,
  };
}

function isEligibleRepo(repo: GitHubRepo): boolean {
  if (repo.fork || repo.archived) return false;
  if (repo.name.toLowerCase() === GITHUB_USERNAME.toLowerCase()) return false;
  return true;
}

function hasMeaningfulContent(repo: GitHubRepo): boolean {
  const hasDescription = Boolean(repo.description && repo.description.trim().length > 0);
  const hasTopics = Array.isArray(repo.topics) && repo.topics.length > 0;
  return hasDescription || hasTopics;
}

export async function getPublicRepositories(): Promise<RepositoriesResult> {
  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers: getGitHubHeaders("application/vnd.github+json"),
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      const isRateLimited = res.status === 403 || res.status === 429;
      return {
        repos: FALLBACK_REPOS.filter(isEligibleRepo).map(enrichRepo),
        isFromFallback: true,
        notice: isRateLimited
          ? "GitHub REST API rate limit reached; displaying cached repository snapshot."
          : `GitHub API returned HTTP ${res.status}; displaying cached repository snapshot.`,
      };
    }

    const data = (await res.json()) as unknown;
    if (!Array.isArray(data)) {
      return {
        repos: FALLBACK_REPOS.filter(isEligibleRepo).map(enrichRepo),
        isFromFallback: true,
        notice: "Unexpected GitHub API response; displaying cached repository snapshot.",
      };
    }

    const eligible = (data as GitHubRepo[])
      .filter(isEligibleRepo)
      .map(enrichRepo);

    return {
      repos: eligible,
      isFromFallback: false,
    };
  } catch {
    return {
      repos: FALLBACK_REPOS.filter(isEligibleRepo).map(enrichRepo),
      isFromFallback: true,
      notice: "Network error reaching GitHub API; displaying cached repository snapshot.",
    };
  }
}

export async function getFeaturedRepositories(
  limit = 4
): Promise<RepositoriesResult> {
  const result = await getPublicRepositories();
  const meaningful = result.repos.filter(hasMeaningfulContent);

  const featured: ClassifiedRepo[] = [];
  for (const name of FEATURED_REPOSITORY_NAMES) {
    const match = meaningful.find(
      (r) => r.name.toLowerCase() === name.toLowerCase()
    );
    if (match) featured.push(match);
  }

  for (const repo of meaningful) {
    if (featured.length >= limit) break;
    if (!featured.some((f) => f.name === repo.name)) {
      featured.push(repo);
    }
  }

  return {
    repos: featured.slice(0, limit),
    isFromFallback: result.isFromFallback,
    notice: result.notice,
  };
}

export async function getRepositoryLanguages(
  slug: string,
  fallbackLanguage?: string | null
): Promise<string[]> {
  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${encodeURIComponent(slug)}/languages`,
      {
        headers: getGitHubHeaders("application/vnd.github+json"),
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) {
      return fallbackLanguage ? [fallbackLanguage] : [];
    }
    const data = (await res.json()) as Record<string, number>;
    const langs = Object.entries(data)
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang);
    return langs.length > 0
      ? langs
      : fallbackLanguage
        ? [fallbackLanguage]
        : [];
  } catch {
    return fallbackLanguage ? [fallbackLanguage] : [];
  }
}

export async function getRepositoryTopics(
  slug: string,
  fallbackTopics: string[] = []
): Promise<string[]> {
  if (fallbackTopics.length > 0) return fallbackTopics;
  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${encodeURIComponent(slug)}/topics`,
      {
        headers: getGitHubHeaders("application/vnd.github+json"),
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return fallbackTopics;
    const data = (await res.json()) as { names?: string[] };
    return Array.isArray(data.names) ? data.names : fallbackTopics;
  } catch {
    return fallbackTopics;
  }
}

export async function getRepositoryReadme(
  slug: string,
  defaultBranch = "main"
): Promise<{ content: string | null; error: string | null }> {
  // 1. Try GitHub REST API raw README endpoint
  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${encodeURIComponent(slug)}/readme`,
      {
        headers: getGitHubHeaders("application/vnd.github.raw+json"),
        next: { revalidate: 3600 },
      }
    );

    if (res.ok) {
      const text = await res.text();
      if (text.trim().length > 0) {
        return { content: text, error: null };
      }
      return { content: null, error: "README.md is empty." };
    }

    if (res.status === 404) {
      return { content: null, error: "No README.md found in this repository." };
    }
  } catch {
    // Fall through to raw.githubusercontent.com
  }

  // 2. Fallback to raw.githubusercontent.com (does not consume REST API quota)
  const branches = Array.from(new Set([defaultBranch, "main", "master"]));
  const filenames = ["README.md", "readme.md", "Readme.md"];

  for (const branch of branches) {
    for (const filename of filenames) {
      try {
        const rawRes = await fetch(
          `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${encodeURIComponent(slug)}/${encodeURIComponent(branch)}/${filename}`,
          { next: { revalidate: 3600 } }
        );
        if (rawRes.ok) {
          const text = await rawRes.text();
          if (text.trim().length > 0) {
            return { content: text, error: null };
          }
        }
      } catch {
        // Continue trying fallback branch/filename
      }
    }
  }

  return {
    content: null,
    error: "No README.md found or unable to retrieve README content from GitHub.",
  };
}

export async function getRepositoryDetail(
  slug: string
): Promise<RepositoryDetailBundle | null> {
  let rawRepo: GitHubRepo | null = null;
  let isFromFallback = false;

  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${encodeURIComponent(slug)}`,
      {
        headers: getGitHubHeaders("application/vnd.github+json"),
        next: { revalidate: 3600 },
      }
    );

    if (res.status === 404) {
      return null;
    }

    if (res.ok) {
      rawRepo = (await res.json()) as GitHubRepo;
    } else {
      const fallbackMatch = FALLBACK_REPOS.find(
        (r) => r.name.toLowerCase() === slug.toLowerCase()
      );
      if (fallbackMatch) {
        rawRepo = fallbackMatch;
        isFromFallback = true;
      }
    }
  } catch {
    const fallbackMatch = FALLBACK_REPOS.find(
      (r) => r.name.toLowerCase() === slug.toLowerCase()
    );
    if (fallbackMatch) {
      rawRepo = fallbackMatch;
      isFromFallback = true;
    }
  }

  if (!rawRepo) {
    return null;
  }

  const [languages, topics, readmeResult] = await Promise.all([
    getRepositoryLanguages(rawRepo.name, rawRepo.language),
    getRepositoryTopics(rawRepo.name, rawRepo.topics || []),
    getRepositoryReadme(rawRepo.name, rawRepo.default_branch || "main"),
  ]);

  const enriched = enrichRepo({
    ...rawRepo,
    topics,
  });

  return {
    repo: enriched,
    languages,
    readme: readmeResult.content,
    readmeError: readmeResult.error,
    isFromFallback,
  };
}

export function formatRepoDate(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
