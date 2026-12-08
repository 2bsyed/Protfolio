import React from "react";
import Link from "next/link";
import { GraduationCap, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const emailHref = SITE_CONFIG.contact.email
    ? `mailto:${SITE_CONFIG.contact.email}`
    : "/contact";
  const scholarHref = SITE_CONFIG.contact.scholarUrl || "/contact";
  const linkedinHref = SITE_CONFIG.contact.linkedinUrl || "/contact";

  return (
    <footer className="w-full border-t border-light-outline-variant bg-light-surface">
      <div className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm sm:gap-gutter-md">
          <span className="font-label text-label-lg text-light-on-surface">
            {SITE_CONFIG.name}
          </span>
          <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            {SITE_CONFIG.role}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          <div className="flex items-center gap-gutter-md text-light-on-surface-variant">
            <a
              href={SITE_CONFIG.github.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-light-primary transition-colors duration-state-change"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>

            {SITE_CONFIG.contact.scholarUrl ? (
              <a
                href={scholarHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Scholar"
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                <GraduationCap className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="Google Scholar (Configure on Contact page)"
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                <GraduationCap className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            )}

            {SITE_CONFIG.contact.linkedinUrl ? (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="LinkedIn (Configure on Contact page)"
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </Link>
            )}

            {SITE_CONFIG.contact.email ? (
              <a
                href={emailHref}
                aria-label="Email"
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="Contact & Email"
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            )}
          </div>

          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
