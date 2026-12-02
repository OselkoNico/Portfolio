# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: technical recruiters and hiring developers at companies hiring **junior Full Stack developers who use AI in their work** (Claude Code, LLMs, agents). They arrive from the CV, LinkedIn or GitHub, usually skim on desktop in a few minutes, and want to confirm three things: the stack is real, the projects are real and readable, and how to reach Osel.

Secondary: developers who open the repositories to judge code quality (tests, CI, README, commit history).

## Product Purpose

Personal portfolio of Osel Francisco Nicolás Benitez: the place where the things he builds are shown and kept up to date. Success means a recruiter leaves knowing what he can build, can open each repository, downloads the CV and gets in touch.

## Positioning

- Junior Full Stack developer (JavaScript/TypeScript: Angular, React, Node.js/Express, MySQL/MongoDB) with a strong interest in applied AI. He uses Claude Code daily to develop, debug and document, and has written his own skills to automate ticket, PR and commit documentation, always keeping code review in the loop.
- Career change from 10+ years as a master plumber (diagnosis of faults, direct client contact, planning by priority and deadline). That background is a real differentiator, not something to hide.
- The portfolio itself is built with AI (Claude Code + Codex) and can be presented as evidence of that way of working.
- Full stack is the core; AI is the plus. It is not positioned as an AI-only profile.

## Operating Context

- Current situation (from Oct 2026): Full Stack developer intern at **Ddreamers**, working on USA-LO (international web shop with per-country products, currency and language) through Jira tickets, code review and a tutor.
- Availability message: **open to opportunities**. Do not say "immediate start".
- Location: Sopela (Bizkaia), near Bilbao. On-site, hybrid or remote.
- Languages of the site: **Spanish and English**, with a language switch. Spanish is the source text; English follows it.

## Capabilities and Constraints

- Stack already in place: React 19, Vite, TypeScript, Tailwind CSS 4, React Router 7 (routes `/`, `/proyectos`, `/aptitudes`, `/sobre-mi`), lucide-react and react-icons. Content lives in typed files under `src/data/` and `src/types/`.
- Static site, no backend. The contact form in the mockup has no send mechanism decided yet (open decision).
- Deploy target: not decided yet (open decision).
- Pages: Home and Projects are built; Skills ("Aptitudes") and About & Contact ("Sobre mí y Contacto") are placeholders.

## Brand Commitments

- Name shown: Osel Francisco Nicolás Benitez (short form "Osel F. Nicolás Benitez").
- Binding visual reference chosen by the user: the mockups in `/Users/oselnicolas/Documents/Formación/Portfolio/imagenes/` (1. Página principal, 2. Página de proyectos, 3. Página sobre mí, 4. Página de habilidades). Their look is binding; their copy and numbers are placeholder.
- Voice: plain, honest and specific. Spanish without unnecessary anglicisms; no inflated seniority claims for a junior profile.

## Evidence on Hand

- CVs (source of truth for content): `/Users/oselnicolas/Documents/Formación/Proyecto fin de curso/CV Genérico/CV IA/CV_Osel_F_Nicolas_Benitez_IA.pdf` (Spanish) and `..._IA_EN.pdf` (English). The file in `public/cv-osel-francisco-nicolas-benitez.pdf` is an outdated version.
- Repositories at github.com/OselkoNico:
  - `gestion-proveedores` (Angular 21 frontend) + `Angular-NodeJS-Backend` (Express 5 + MySQL API, JWT, roles, Vitest/Supertest, GitHub Actions).
  - `gestion-pacientes` (React 19 + TS SPA and Express API, validation on both sides, Vitest/Supertest/Testing Library).
  - `gestion-suministros-api` (Express 5 + Mongoose, centralised error handling, SKU-based REST API).
  - `aprendiendo-java` (24-week plan from TS to Java + Spring Boot, in progress).
  - `Portfolio` (this site).
- Training: Curso Superior FullStack Developer, Deusto Formación, 750 h (Feb–Sep 2026). Grado Medio de Instalaciones Eléctricas, Jesuitak Politeknikoa (2013–2015).
- Languages: Spanish native, English B2, Basque A2.
- Contact: oselfrancisco.nb@gmail.com, GitHub OselkoNico, LinkedIn (Osel Francisco Nicolás Benitez). Whether to publish the phone number is undecided.
- Photo: `src/assets/avatar-112.webp` and `src/assets/avatar-168.webp`. Social previews use `public/avatar-social.jpg`.
- **Absent, never fabricate:** test-coverage percentages, test counts, latency numbers, ISO certifications, "0 days" style claims, live demos or Swagger/Postman links (none are deployed), Docker setups not present in the repos, testimonials or client names.

## Product Principles

1. Every claim can be checked: a repository, the CV or the code backs it.
2. Projects are the protagonists; each one says what it does, what it is built with and where to see the code.
3. Show the path: the move from the trade to software, and the use of AI, are told as strengths with concrete facts.
4. Keep it current: content comes from typed data files so new projects are cheap to add.
5. Fast to scan for a recruiter, deep enough for a developer.

## Accessibility & Inclusion

No product-specific requirement established beyond a sensible baseline (WCAG AA contrast, keyboard navigation, reduced motion respected).
