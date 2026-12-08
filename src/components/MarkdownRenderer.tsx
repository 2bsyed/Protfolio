import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeHighlight from "rehype-highlight";

interface MarkdownRendererProps {
  content: string;
  githubContext?: {
    owner: string;
    repo: string;
    branch: string;
  };
}

function resolveGitHubAssetUrl(
  url: string | undefined,
  ctx?: { owner: string; repo: string; branch: string },
  isImage = false
): string {
  if (!url) return "#";
  const trimmed = url.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("#")
  ) {
    return trimmed;
  }
  if (!ctx) return trimmed;

  const cleanPath = trimmed.replace(/^\.?\//, "");
  if (isImage) {
    return `https://raw.githubusercontent.com/${ctx.owner}/${encodeURIComponent(
      ctx.repo
    )}/${encodeURIComponent(ctx.branch)}/${cleanPath}`;
  }
  return `https://github.com/${ctx.owner}/${encodeURIComponent(
    ctx.repo
  )}/blob/${encodeURIComponent(ctx.branch)}/${cleanPath}`;
}

const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code || []), "className"],
    span: [...(defaultSchema.attributes?.span || []), "className"],
    pre: [...(defaultSchema.attributes?.pre || []), "className"],
    img: [...(defaultSchema.attributes?.img || []), "src", "alt", "title", "width", "height"],
    a: [...(defaultSchema.attributes?.a || []), "href", "title", "target", "rel"],
  },
};

export function MarkdownRenderer({
  content,
  githubContext,
}: MarkdownRendererProps) {
  return (
    <div className="flex flex-col gap-5 text-light-on-surface-variant break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeRaw,
          [rehypeSanitize, sanitizeSchema],
          [rehypeHighlight, { detect: true, ignoreMissing: true }],
        ]}
        components={{
          h1: ({ children }) => (
            <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-light-on-surface pt-2 border-b border-light-outline-variant pb-3">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="font-headline text-headline-md text-light-on-surface pt-4 border-t border-light-outline-variant">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="font-headline text-title-lg text-light-on-surface pt-2">
              {children}
            </h4>
          ),
          h4: ({ children }) => (
            <h5 className="font-body text-title-md text-light-on-surface pt-1">
              {children}
            </h5>
          ),
          p: ({ children }) => (
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="flex flex-col gap-2 pl-5 list-disc font-body text-body-md text-light-on-surface-variant">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="flex flex-col gap-2 pl-5 list-decimal font-body text-body-md text-light-on-surface-variant">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-light-primary pl-4 py-1 bg-light-surface-container-low font-body text-body-md text-light-on-surface-variant">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="border-light-outline-variant my-2" />,
          a: ({ href, children }) => {
            const resolved = resolveGitHubAssetUrl(
              typeof href === "string" ? href : undefined,
              githubContext,
              false
            );
            const isExternal = /^https?:\/\//i.test(resolved);
            return (
              <a
                href={resolved}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-light-primary underline underline-offset-4 hover:opacity-75 transition-opacity"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const resolved = resolveGitHubAssetUrl(
              typeof src === "string" ? src : undefined,
              githubContext,
              true
            );
            const altText = alt || "Repository documentation figure";
            // Render inline badges unobtrusively; full figures in clean editorial frame
            const isShieldBadge = resolved.includes("img.shields.io");
            if (isShieldBadge) {
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={resolved}
                  alt={altText}
                  loading="lazy"
                  className="inline-block h-5 w-auto mr-1.5 align-middle grayscale"
                />
              );
            }
            return (
              <span className="block my-2 border border-light-outline-variant rounded-sm bg-light-surface-container-low overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolved}
                  alt={altText}
                  loading="lazy"
                  className="w-full h-auto object-contain max-h-[540px]"
                />
              </span>
            );
          },
          pre: ({ children }) => (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden">
              <pre className="p-gutter-md overflow-x-auto font-mono text-mono-sm text-light-on-surface leading-relaxed">
                {children}
              </pre>
            </div>
          ),
          code: ({ className, children, ...props }) => {
            const isBlock = Boolean(className && className.includes("language-"));
            if (isBlock) {
              return (
                <code className={`${className} font-mono text-mono-sm`} {...props}>
                  {children}
                </code>
              );
            }
            return (
              <code
                className="font-mono text-mono-sm px-1.5 py-0.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm text-light-on-surface"
                {...props}
              >
                {children}
              </code>
            );
          },
          table: ({ children }) => (
            <div className="overflow-x-auto border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
              <table className="w-full text-left border-collapse">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-light-outline-variant">
              {children}
            </tbody>
          ),
          th: ({ children }) => (
            <th className="py-2.5 px-4 font-mono text-mono-sm text-light-on-surface uppercase">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="py-2.5 px-4 font-body text-body-md text-light-on-surface-variant">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
