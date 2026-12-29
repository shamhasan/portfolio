# AGENTS.md — Ihtishamul Hasan Personal Portfolio (Vanilla Edition)

## Project Summary
Single-page editorial personal portfolio for Ihtishamul Hasan (Software Engineer — Flutter, Full-Stack & FDE-leaning). Built purely with HTML5, Tailwind CSS, and Vanilla JS (ES6+), deployed as a static site on GitHub Pages. No frontend frameworks, no backend, no analytics, and no `mailto:` triggers.

## Tech Stack
- Markup: HTML5 (`index.html`)
- Styling: Tailwind CSS (Play CDN or CLI build) + custom `styles.css`
- Logic: Vanilla JavaScript ES6+ (`app.js`, `data/portfolio-data.js`)
- Fonts: Google Fonts (`Inter` 300–900, `Instrument Serif` italic 400)
- Hosting: GitHub Pages (static)

## Commands
No bundler/build step is strictly required if using Tailwind CDN.
- Local preview: `npx serve .` or `python -m http.server 8000`
- Lint HTML/JS (optional): verify via browser DevTools Console (zero errors/warnings)
- Deploy: push to `main` branch configured with GitHub Pages

## Folder Structure
```text
/
├── index.html
├── styles.css
├── app.js
├── data/
│   └── portfolio-data.js
├── assets/
│   ├── portrait-bw.webp       # [DUMMY for v1]
│   └── projects/              # [DUMMY .webp thumbnails for v1]
└── docs/                      # Source of truth documentation
```

## Core Conventions & Hard Rules
- **Single source of truth for text/data:** All bilingual (`en` / `id`) copy, 6 projects, experience timeline, and tech stack live in `data/portfolio-data.js`. Do not hardcode project descriptions in `index.html`.
- **Default language:** Always default to `en` on first visit; persist user choice (`en` | `id`) in `localStorage`.
- **No `mailto:` anywhere:** Primary 3D Metallic CTA opens LinkedIn (`https://linkedin.com/in/ihtishamul-hasan`) in a new tab (`noopener,noreferrer`). Email (`ihtishamulhasaaan@gmail.com`) is Copy-to-Clipboard only.
- **Exact 6 projects:** `Ardy's Barbershop`, `Biblio`, `BukuBiruKu`, `Dzikra`, `Stori Studio`, `Zerra Digital Library`.
- **Forbidden items:** Do NOT include `FioKana`, do NOT list `TypeScript` in Tech Stack, do NOT show internal repo names in parentheses on Zerra Digital Library (`be-digital-library`, `web-admin`).
- **Keep headers sharp:** In the Document Rack, `.doc-header` must NEVER blur. Only `.doc-body` blurs. Hover lifts card `translateY(-12px)` without changing `z-index`.

## Agent Workflow
1. Read this file and `@docs/PRD.md`, `@docs/DESIGN_SYSTEM.md`, `@docs/ARCHITECTURE.md`, and `@docs/TASKS.md` before writing code.
2. Execute **one task at a time** in the order defined in `@docs/TASKS.md`.
3. After finishing a task, run its verification step, check the box `- [x]` in `docs/TASKS.md`.
4. Record any new technical decisions in `@docs/DECISIONS.md` and unresolved questions in `@docs/OPEN_QUESTIONS.md`.
5. Never invent features outside `@docs/PRD.md`.

## Documentation Pointers
- Requirements & scope: `@docs/PRD.md`
- Visual tokens & animations (1:1 from HTML prototype): `@docs/DESIGN_SYSTEM.md`
- File structure & DOM modules: `@docs/ARCHITECTURE.md`
- Data schema & content entries: `@docs/DATA_MODEL.md`
- Technical stack & constraints: `@docs/TECH_STACK.md`
- Coding standards: `@docs/CONVENTIONS.md`
- QA checklist: `@docs/TESTING.md`
- Ordered implementation checklist: `@docs/TASKS.md`
- Logged decisions: `@docs/DECISIONS.md`
- Open items / dummy replacements: `@docs/OPEN_QUESTIONS.md`
- Visual reference (read-only): `@prototype.html`