import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  formatRepoDate,
  getPublicRepositories,
  getRepositoryDetail,
} from "@/lib/github";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ProjectPreviewFrame } from "@/components/ProjectPreviewFrame";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const detail = await getRepositoryDetail(decodedSlug);

  if (!detail) {
    return { title: "Project Not Found" };
  }

  return {
    title: detail.repo.name,
    description:
      detail.repo.description ||
      `GitHub repository ${detail.repo.name} by Syed Abrar Fiaz.`,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  const [detail, allReposResult] = await Promise.all([
    getRepositoryDetail(decodedSlug),
    getPublicRepositories(),
  ]);

  if (!detail) {
    notFound();
  }

  const { repo, languages, readme, readmeError, isFromFallback } = detail;

  const techStack: string[] = [];
  for (const lang of languages) {
    if (!techStack.includes(lang)) techStack.push(lang);
  }
  for (const topic of repo.topics) {
    if (
      !techStack.some(
        (existing) => existing.toLowerCase() === topic.toLowerCase()
      )
    ) {
      techStack.push(topic);
    }
  }

  const relatedRepos = allReposResult.repos
    .filter(
      (candidate) =>
        candidate.name.toLowerCase() !== repo.name.toLowerCase() &&
        Boolean(candidate.description)
    )
    .slice(0, 3);

  return (
    <>
      {/* BREADCRUMB & PROJECT HEADER */}
      <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-md pb-section-lg lg:pt-section-lg lg:pb-section-xl border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link
              href="/projects"
              className="font-mono text-mono-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              Projects
            </Link>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              /
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface">
              {repo.name}
            </span>
          </nav>

          {/* Title & GitHub Repository Action */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md max-w-4xl">
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance break-words">
                {repo.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                {repo.description ||
                  "No repository description provided on GitHub."}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>Explore Repository</span>
              </a>
            </div>
          </div>

          {isFromFallback && (
            <div
              role="status"
              className="px-4 py-3 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm text-light-on-surface-variant"
            >
              GitHub REST API metadata rate-limited; showing cached repository
              metadata alongside live README retrieval when available.
            </div>
          )}

          {/* Metadata Strip */}
          <dl className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-light-outline-variant divide-y md:divide-y-0 md:divide-x divide-light-outline-variant">
            <div className="py-4 md:pr-6 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Primary Language
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {repo.language || "Repository"}
              </dd>
            </div>
            <div className="py-4 md:px-6 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Stars
              </dt>
              <dd className="font-label text-label-lg tabular-nums text-light-on-surface">
                ★ {repo.stargazers_count}
              </dd>
            </div>
            <div className="py-4 md:px-6 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Last Updated
              </dt>
              <dd className="font-label text-label-lg tabular-nums text-light-on-surface">
                {formatRepoDate(repo.updated_at)}
              </dd>
            </div>
            <div className="py-4 md:pl-6 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Default Branch
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {repo.default_branch}
              </dd>
            </div>
          </dl>

          {/* Repository Topics */}
          {repo.topics.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {repo.topics.map((topic) => (
                <span
                  key={topic}
                  className="font-mono text-mono-sm px-2.5 py-1 bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant rounded-sm"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROJECT PREVIEW */}
      <section
        aria-label="Project preview"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg border-b border-light-outline-variant"
      >
        <div className="border border-light-outline-variant rounded-sm overflow-hidden">
          <ProjectPreviewFrame
            name={repo.name}
            language={repo.language}
            topics={repo.topics}
            imageUrl={repo.previewImageUrl}
            className="aspect-video w-full border-b-0"
          />
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      {techStack.length > 0 && (
        <section
          aria-labelledby="stack-heading"
          className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg border-b border-light-outline-variant"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                EXTRACTED METADATA
              </span>
              <h2
                id="stack-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Technology Stack
              </h2>
            </div>

            <div className="lg:col-span-8 flex flex-wrap gap-3">
              {techStack.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-label text-label-lg text-light-on-surface"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROJECT README DOCUMENTATION */}
      <section
        aria-labelledby="readme-heading"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-2 lg:sticky lg:top-24">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              REPOSITORY DOCUMENTATION
            </span>
            <h2
              id="readme-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              README.md
            </h2>
            <p className="font-mono text-mono-sm text-light-on-surface-variant pt-1">
              Sourced from github.com/{SITE_CONFIG.github.username}/{repo.name}
            </p>
          </div>

          <article className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg md:p-gutter-xl overflow-hidden">
            {readme ? (
              <MarkdownRenderer
                content={readme}
                githubContext={{
                  owner: SITE_CONFIG.github.username,
                  repo: repo.name,
                  branch: repo.default_branch,
                }}
              />
            ) : (
              <div className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {readmeError ||
                    "This repository does not currently contain a README.md file."}
                </p>
                <div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
                  >
                    <span>Open {repo.name} on GitHub</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* SOURCE CODE CALLOUT */}
      <section
        aria-labelledby="source-heading"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg border-b border-light-outline-variant"
      >
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-2 min-w-0">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              SOURCE CODE
            </span>
            <h2
              id="source-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Inspect the repository on GitHub
            </h2>
            <p className="font-mono text-mono-sm text-light-on-surface-variant break-all">
              git clone {repo.html_url}.git
            </p>
          </div>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0"
          >
            <span>Open GitHub Repository</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      {relatedRepos.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
        >
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                  MORE REPOSITORIES
                </span>
                <h2
                  id="related-heading"
                  className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
                >
                  Related Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="font-label text-label-lg text-light-primary hover:underline underline-offset-4 shrink-0"
              >
                All Projects
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {relatedRepos.map((related) => (
                <Link
                  key={related.id}
                  href={`/projects/${encodeURIComponent(related.name)}`}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-4 hover:border-light-primary transition-colors duration-state-change"
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {related.language || "Repository"}
                    </span>
                    <h3 className="font-body text-title-md text-light-on-surface break-words">
                      {related.name}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {related.description}
                    </p>
                  </div>
                  <span className="font-label text-label-lg text-light-primary">
                    View Documentation →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
