import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getAllWritingArticles,
  getWritingArticleBySlug,
} from "@/lib/writing";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface WritingArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllWritingArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: WritingArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getWritingArticleBySlug(decodeURIComponent(slug));
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function WritingArticlePage({
  params,
}: WritingArticlePageProps) {
  const { slug } = await params;
  const article = getWritingArticleBySlug(decodeURIComponent(slug));
  if (!article) {
    notFound();
  }

  const allArticles = getAllWritingArticles();
  const related = allArticles.filter(
    (item) => item.slug !== article.slug
  );

  return (
    <article className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-gutter-lg border-b border-light-outline-variant">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Writing</span>
          </Link>
          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
            {article.date} · {article.readingTime}
          </span>
        </div>

        {/* Article Header */}
        <header className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              {article.category}
            </span>
            {article.isTemplate && (
              <span className="font-mono text-label-sm px-2 py-0.5 bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant uppercase">
                Template Entry
              </span>
            )}
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {article.title}
          </h1>

          {article.summary && (
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {article.summary}
            </p>
          )}
        </header>

        {/* Article Body */}
        <div className="border-t border-light-outline-variant pt-gutter-xl">
          <MarkdownRenderer content={article.content} />
        </div>

        {/* Related Posts Slot */}
        <div className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
            More Notes
          </span>
          {related.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {related.slice(0, 2).map((item) => (
                <Link
                  key={item.slug}
                  href={`/writing/${encodeURIComponent(item.slug)}`}
                  className="border border-light-outline-variant bg-light-surface-container-lowest p-4 rounded-sm hover:border-light-primary transition-colors flex flex-col gap-1.5"
                >
                  <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
                    {item.category}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="font-body text-body-md text-light-on-surface-variant">
              Related notes will appear here as additional articles are
              published.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
