# TASKS.md — Ordered Implementation Checklist

## Phase 0: Scaffolding & Styling Base
- [x] **T-01:** Create folder structure (`index.html`, `styles.css`, `app.js`, `data/portfolio-data.js`, `assets/projects/`). *(Verify: all files exist at root)*
- [x] **T-02:** Extract all CSS from prototype into `styles.css` (using `#0b0b0c` background, textures, keyframes, depth stack for 6 layers `data-layer="0..5"`, metallic CTA, orbital waves, reduced-motion). *(Verify: open `index.html`, zero CSS syntax errors)*

## Phase 1: Data Layer (`data/portfolio-data.js`)
- [x] **T-03 (F-04, F-07, F-09):** Populate `PROFILE` (`ihtishamulhasaaan@gmail.com`, LinkedIn, GitHub `https://github.com/shamhasan/`), `PARTNERS` (no FioKana), `TECH_STACK` (no TypeScript), `EXPERIENCE` (4 entries EN/ID), `PROJECTS` (6 entries EN/ID with dummy image refs, no FioKana, no internal repo names on Zerra Digital Library), and `UI_COPY` (EN/ID). *(Verify: import cleanly in browser console with zero ReferenceError)*

## Phase 2: Layout & Core Interactivity
- [x] **T-04 (F-01, F-10):** Build 3-point Header with `EN / ID` toggle (default `EN`, persisted in `localStorage`). *(Verify: fresh load = EN, reload after switching = ID)*
- [x] **T-05 (F-02, F-03):** Build Sticky Hero (`SOFTWARE ENGINEER`, spotlight, grid, partner marquee) and scroll-linked rise-over fade. *(Verify: smooth fade & scale while scrolling down)*
- [x] **T-06 (F-04, F-05):** Render 6 white Document Rack cards (`data-layer="0..5"`) dynamically from `PROJECTS` with responsive negative margins and blur strictly on `.doc-body`. *(Verify: all 6 titles crisp, hover lifts without z-index jump)*
- [x] **T-07 (F-06):** Implement shared-element morph open/close modal for **all 6 projects** + `ESC` key handler. *(Verify: click each of 6 cards, verify content switches by language, press ESC to close)*
- [x] **T-08 (F-07):** Build About section (B&W silhouette dummy portrait with replaying `IntersectionObserver` curtain reveal, 2 capability cards, Experience Timeline, monochrome Tech Stack marquee). *(Verify: scroll out and back in replays reveal)*
- [x] **T-09 (F-08, F-09):** Build Contact section (3D Metallic CTA -> LinkedIn, no `mailto:`) and Minimal Two-Column Footer (copy email pill + LinkedIn/GitHub icons + sequential orbital wave rings on hover). *(Verify: confirm zero `mailto:` in DOM, copy pill works, hover triggers wave)*

## Phase 3: QA & GitHub Pages Deploy
- [ ] **T-10 (NFR-03, NFR-04):** Audit responsive viewports (`360px`, `768px`, `1440px`), `prefers-reduced-motion`, and DevTools Console (0 errors). *(Verify: checklist in `docs/TESTING.md` passes)*
- [ ] **T-11:** Commit, push to GitHub repository, and verify live GitHub Pages URL. *(Verify: live URL loads all styles, fonts, and interactions)*