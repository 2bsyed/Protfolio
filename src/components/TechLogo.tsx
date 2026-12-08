import React from "react";

export type TechName =
  | "Python"
  | "C++"
  | "JavaScript"
  | "TypeScript"
  | "Dart"
  | "Django"
  | "FastAPI"
  | "Next.js"
  | "Flutter"
  | "PyTorch"
  | "scikit-learn"
  | "CatBoost"
  | "XGBoost"
  | "Hugging Face"
  | "Ollama"
  | "LLMs"
  | "PostgreSQL"
  | "pgvector"
  | "Docker"
  | "Git"
  | "GitHub"
  | "Google Colab";

interface TechLogoProps {
  name: TechName;
  className?: string;
}

export function TechLogo({ name, className = "w-5 h-5 shrink-0" }: TechLogoProps) {
  switch (name) {
    case "Python":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.9 2C9 2 7.5 3.3 7.5 5.4V8h4.7v.9H5.6C3.5 8.9 2 10.4 2 13s1.4 4.1 3.5 4.1h2v-2.4c0-1.7 1.3-3.1 3.1-3.1h4.8c1.5 0 2.6-1.1 2.6-2.6V5.4C18 3.3 16.5 2 11.9 2zm-2 2.2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zM12.1 22c2.9 0 4.4-1.3 4.4-3.4V16h-4.7v-.9h6.6c2.1 0 3.6-1.5 3.6-4.1s-1.4-4.1-3.5-4.1h-2v2.4c0 1.7-1.3 3.1-3.1 3.1H8.6c-1.5 0-2.6 1.1-2.6 2.6v3.6c0 2.1 1.5 3.4 6.1 3.4zm2-2.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" />
        </svg>
      );
    case "C++":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
          <path d="M10.5 9.5a3 3 0 1 0 0 5" />
          <path d="M13.5 12h3M15 10.5v3" />
          <path d="M17.5 12h3M19 10.5v3" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M10 11v5a1.5 1.5 0 0 1-3 0" />
          <path d="M14 16c.5.7 1.2 1 2 1 1.1 0 1.8-.6 1.8-1.4 0-.9-.7-1.3-1.8-1.7-1-.4-1.7-.8-1.7-1.6 0-.8.7-1.3 1.7-1.3.7 0 1.3.2 1.7.7" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M7.5 11h4M9.5 11v6" />
          <path d="M14 16c.5.7 1.2 1 2 1 1.1 0 1.8-.6 1.8-1.4 0-.9-.7-1.3-1.8-1.7-1-.4-1.7-.8-1.7-1.6 0-.8.7-1.3 1.7-1.3.7 0 1.3.2 1.7.7" />
        </svg>
      );
    case "Dart":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.3 6.3L12 2l7.8 5.2L21 15l-5.7 5.7L7.5 18 3 12.2 6.3 6.3zm2.1 1.2L5.6 12l2.6 4.1 6.7 2.4 3.9-3.9-.9-6.2L12 4.5 8.4 7.5z" />
          <path d="M9.2 9.2l7.6 1.1 1.1 7.6-7.6-1.1-1.1-7.6z" />
        </svg>
      );
    case "Django":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10.5 3h3v13.8c-1.5.3-2.7.4-4 .4-3.7 0-5.6-1.7-5.6-4.9 0-3.1 2-5.1 5.2-5.1.5 0 .9 0 1.4.2V3zm0 7c-.4-.1-.8-.2-1.2-.2-1.7 0-2.7 1-2.7 2.8 0 1.7.9 2.7 2.7 2.7.4 0 .7 0 1.2-.1V10zM16 7.5h3v9.2c0 3.2-.2 4.7-1 6-.7 1.2-1.7 1.9-3.6 2.7l-2.8-1.3c1.9-.9 2.8-1.5 3.4-2.5.6-1 .8-2.2.8-5.5V7.5zm0-4.5h3v3h-3V3z" />
        </svg>
      );
    case "FastAPI":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-.6 16.5v-5.2H8.2L13 5.5v5.2h3.1l-4.7 7.8z" />
        </svg>
      );
    case "Next.js":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15V9l7.5 9.5" />
          <path d="M15 9v4" />
        </svg>
      );
    case "Flutter":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2zM14.3 11.4l-5.6 5.6 5.6 5h6.2l-5.6-5.3 5.6-5.3h-6.2z" />
        </svg>
      );
    case "PyTorch":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l6.5 6.5a6.5 6.5 0 1 1-9.2 9.2A6.5 6.5 0 0 1 9.5 9" />
          <circle cx="15.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case "scikit-learn":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8" cy="14" r="5" />
          <circle cx="16" cy="10" r="5" />
          <path d="M11 11l2 2" />
        </svg>
      );
    case "CatBoost":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17V7l4 4h8l4-4v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
          <circle cx="9.5" cy="14" r="0.75" fill="currentColor" />
          <circle cx="14.5" cy="14" r="0.75" fill="currentColor" />
        </svg>
      );
    case "XGBoost":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5l6 7-6 7" />
          <path d="M10 5l-6 7 6 7" />
          <path d="M13 7h7v10h-7" />
          <path d="M17 12h3" />
        </svg>
      );
    case "Hugging Face":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="10" r="1" fill="currentColor" />
          <circle cx="15" cy="10" r="1" fill="currentColor" />
          <path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2" />
        </svg>
      );
    case "Ollama":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 4v5a4 4 0 0 0 8 0V4" />
          <path d="M8 4c0-1 .8-1.5 1.5-1.5S11 3 11 4" />
          <path d="M13 4c0-1 .8-1.5 1.5-1.5S16 3 16 4" />
          <path d="M7 13.5c-1.5 1-2 3-2 5.5h14c0-2.5-.5-4.5-2-5.5" />
          <circle cx="10.5" cy="9" r="0.6" fill="currentColor" />
          <circle cx="13.5" cy="9" r="0.6" fill="currentColor" />
        </svg>
      );
    case "LLMs":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="6" cy="18" r="2" />
          <circle cx="18" cy="18" r="2" />
          <path d="M8 6h8M6 8v8M18 8v8M8 18h8M7.5 7.5l9 9M16.5 7.5l-9 9" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.5 13c1.5-2 1.5-6.5-1.5-8.5-2-1.2-6-1.2-8 0-3 2-3 6.5-1.5 8.5" />
          <path d="M7 13v5a2 2 0 0 0 2 2h1" />
          <path d="M17 13v4c0 2.2-1.8 4-4 4" />
          <circle cx="9.5" cy="9.5" r="0.75" fill="currentColor" />
          <circle cx="14.5" cy="9.5" r="0.75" fill="currentColor" />
        </svg>
      );
    case "pgvector":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case "Docker":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="10" width="3.5" height="3.5" />
          <rect x="7.5" y="10" width="3.5" height="3.5" />
          <rect x="12" y="10" width="3.5" height="3.5" />
          <rect x="7.5" y="5.5" width="3.5" height="3.5" />
          <rect x="12" y="5.5" width="3.5" height="3.5" />
          <path d="M2 15h18.5c0 3-2.5 5-7.5 5H7c-3 0-5-2-5-5z" />
        </svg>
      );
    case "Git":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="12" r="2.5" />
          <path d="M6 8.5v7" />
          <path d="M8.5 6h3.5a3 3 0 0 1 3 3v.5" />
        </svg>
      );
    case "GitHub":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "Google Colab":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9.5 16.5a4.5 4.5 0 1 1 0-9" />
          <path d="M14.5 7.5a4.5 4.5 0 1 1 0 9" />
          <circle cx="9.5" cy="12" r="1.5" />
          <circle cx="14.5" cy="12" r="1.5" />
        </svg>
      );
  }
}
