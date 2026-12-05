<div align="center">

<img src="public/assets/logo.webp" alt="SAF Logo" width="72" />

# Syed Abrar Fiaz — Developer Portfolio

### Next.js 16 App Router Portfolio & FastAPI Gemini Assistant

[![Live Site](https://img.shields.io/badge/Live_Site-2bsyed.vercel.app-0F172A?style=for-the-badge&logo=vercel&logoColor=white)](https://2bsyed.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<p align="center">
  Personal software engineering portfolio showcasing selected case studies, research work, interactive CV viewer, email-backed hiring/project inquiry flows, and a server-side FastAPI + Gemini assistant.
</p>

</div>

---

## ✨ Key Features

- **Case Studies & Research Showcase**: Dedicated project pages for **AI-Mentor**, **Network Anomaly Detection (Thesis)**, and **EduFlow**.
- **Interactive Gemini Portfolio Assistant**: Server-side FastAPI proxy using the Google Gemini Interactions API with strict prompt-injection guardrails, request validation, and rate limiting.
- **Built-in CV Viewer**: Print-friendly `/cv` route with direct PDF preview and download (`public/assets/Syed-Abrar-Fiaz-CV.pdf`).
- **Hiring & Project Inquiries**: Separate validated contact workflows backed by SMTP email delivery plus optional Cal.com scheduling embed.
- **SEO & Self-Hosted Fonts**: Dynamic `sitemap.ts`, `robots.ts`, canonical metadata, and build-time `next/font` optimization.

---

## 🏗️ Architecture

```mermaid
graph LR
    Browser["🌐 Next.js 16 Frontend"] -->|/api/chat & /api/contact| Proxy["🔀 Next.js Route Handlers"]
    Proxy -->|Server-to-Server HTTP| API["⚡ FastAPI Service (backend/main.py)"]
    API -->|GEMINI_API_KEY| Gemini["✨ Google Gemini API"]
    API -->|SMTP TLS| Mail["✉️ Contact Email"]
```

---

## 🗺️ Public Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Portfolio home & visual overview |
| `/work` | Selected engineering projects & case studies (`/work/[slug]`) |
| `/experience`, `/research` | Work history, education, and thesis highlights |
| `/services`, `/stack`, `/about` | Engineering services, technical stack, and background |
| `/cv` | Interactive CV summary & downloadable PDF |
| `/contact` | Hiring & project inquiry forms + optional Cal.com booking |

---

## 🚀 Local Development

### 1. Frontend (Next.js)
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 2. Backend (FastAPI)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
cp backend/.env.example backend/.env
uvicorn backend.main:app --reload --port 8000
```

### Environment Variables
| Variable | Scope | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Frontend | Canonical production origin (`https://2bsyed.vercel.app`) |
| `FASTAPI_URL` | Frontend (Server-only) | FastAPI backend URL (`http://127.0.0.1:8000` locally) |
| `NEXT_PUBLIC_CALCOM_LINK` | Frontend (Optional) | Cal.com booking path (`username/event`) |
| `GEMINI_API_KEY` | Backend (Secret) | Google Gemini API key (never exposed to the browser) |
| `FRONTEND_ORIGINS` | Backend | Comma-separated CORS origins |
| `CONTACT_TO_EMAIL` / SMTP vars | Backend (Secret) | Destination email and SMTP credentials for `/contact` |

---

## 🧪 Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## 📝 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.
