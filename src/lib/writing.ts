import fs from "fs";
import path from "path";
import {
  WRITING_CATEGORIES,
  type WritingArticle,
  type WritingCategory,
} from "@/config/writing";

export { WRITING_CATEGORIES, type WritingArticle, type WritingCategory };

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: raw };
  }

  const [, header, body] = match;
  const data: Record<string, string> = {};

  for (const line of header.split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const val = line
      .slice(colonIdx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (key) {
      data[key] = val;
    }
  }

  return { data, body };
}

function normalizeCategory(
  raw?: string
): Exclude<WritingCategory, "All"> {
  const valid = WRITING_CATEGORIES.filter((c) => c !== "All") as Exclude<
    WritingCategory,
    "All"
  >[];
  if (raw && valid.includes(raw as Exclude<WritingCategory, "All">)) {
    return raw as Exclude<WritingCategory, "All">;
  }
  return "Research Reproduction";
}

export function getAllWritingArticles(): WritingArticle[] {
  if (!fs.existsSync(WRITING_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(WRITING_DIR, file), "utf-8");
    const { data, body } = parseFrontmatter(raw);

    return {
      slug,
      title: data.title || slug,
      summary: data.summary || "",
      category: normalizeCategory(data.category),
      date: data.date || "[Published Date]",
      readingTime: data.readingTime || "[Reading Time]",
      isTemplate: data.isTemplate === "true",
      content: body.trim(),
    };
  });
}

export function getWritingArticleBySlug(
  slug: string
): WritingArticle | undefined {
  return getAllWritingArticles().find((article) => article.slug === slug);
}
