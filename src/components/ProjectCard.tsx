import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { formatRepoDate, type ClassifiedRepo } from "@/lib/github";
import { ProjectPreviewFrame } from "@/components/ProjectPreviewFrame";

interface ProjectCardProps {
  repo: ClassifiedRepo;
  showPreview?: boolean;
}

export function ProjectCard({ repo, showPreview = true }: ProjectCardProps) {
  const language = repo.language || "Repository";
  const description =
    repo.description && repo.description.trim().length > 0
      ? repo.description
      : "No repository description provided on GitHub.";
  const updated = formatRepoDate(repo.updated_at);
  const topics = repo.topics.slice(0, 5);
  const detailHref = `/projects/${encodeURIComponent(repo.name)}`;

  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col justify-between transition-colors duration-state-change hover:border-light-primary">
      <div>
        {showPreview && (
          <Link href={detailHref} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
            <ProjectPreviewFrame
              name={repo.name}
              language={repo.language}
              topics={repo.topics}
              imageUrl={repo.previewImageUrl}
            />
          </Link>
        )}

        <div className="p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              {language}
            </span>
            <div className="flex items-center gap-gutter-md">
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                ★ {repo.stargazers_count}
              </span>
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                Updated {updated}
              </span>
            </div>
          </div>

          <h3 className="font-headline text-headline-md text-light-on-surface break-words">
            <Link
              href={detailHref}
              className="hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              {repo.name}
            </Link>
          </h3>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {description}
          </p>

          {topics.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {topics.map((topic) => (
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
      </div>

      <footer className="px-gutter-xl py-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-4">
        <Link
          href={detailHref}
          className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span>READ MORE</span>
          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </Link>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
