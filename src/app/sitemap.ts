import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { RESEARCH_WORKS } from "@/data/research";
import { getPublicRepositories } from "@/lib/github";
import { getAllWritingArticles } from "@/lib/writing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/research",
    "/projects",
    "/experience",
    "/education",
    "/activities",
    "/writing",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const researchRoutes = RESEARCH_WORKS.map((work) => ({
    url: `${baseUrl}/research/${work.slug}`,
    lastModified: new Date(),
  }));

  const writingRoutes = getAllWritingArticles().map((article) => ({
    url: `${baseUrl}/writing/${encodeURIComponent(article.slug)}`,
    lastModified: new Date(),
  }));

  const { repos } = await getPublicRepositories();
  const projectRoutes = repos.map((repo) => ({
    url: `${baseUrl}/projects/${encodeURIComponent(repo.name)}`,
    lastModified: repo.updated_at ? new Date(repo.updated_at) : new Date(),
  }));

  return [
    ...staticRoutes,
    ...researchRoutes,
    ...writingRoutes,
    ...projectRoutes,
  ];
}
