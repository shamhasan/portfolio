# Architecture

Arsitektur **Static Multi-File Vanilla** (tanpa bundler/build step):

- `index.html` — Kerangka DOM utama: Grain Overlay, Overhead Spotlight, Header 3-titik, Sticky Hero, Rak Dokumen (`#doc-rack`), About (`#about`), Contact (`#contact`), Footer (`footer`), Morph Layer (`#shared-morph`), dan Detail Modal (`#detail-view`).
- `styles.css` — Custom CSS variables, `.grain-overlay`, `.hero-grid`, `.footer-grid`, `@keyframes` (spotlight, marquee, orbital wave), aturan depth-of-field `.doc-card`, `.btn-metallic`, `.reveal-curtain`, dan `@media (prefers-reduced-motion: reduce)`.
- `data/portfolio-data.js` — Sumber data tunggal (bilingual `en` / `id`) berisi `PROFILE`, `PARTNERS`, `PROJECTS` (6 item), `EXPERIENCE` (4 item), `TECH_STACK`, dan `UI_COPY`.
- `app.js` — Logika runtime:
  1. `initLanguage()` — baca `localStorage.getItem('lang') || 'en'`, render semua teks `[data-i18n]` dan komponen dinamis.
  2. `renderProjects()` — generate 6 kartu di `#doc-rack` dengan `data-layer="0..5"`.
  3. `renderExperience()` & `renderTechStack()` — populate timeline dan marquee (duplikasi track untuk infinite loop).
  4. `initHeroScroll()` — `scroll` passive listener untuk fade/scale `#hero-sticky`.
  5. `initAboutObserver()` — `IntersectionObserver` (`threshold: 0.2`) tanpa `unobserve` agar reveal selalu replay.
  6. `initDocumentRackHover()` — toggle `.has-hover` dan `.is-active`.
  7. `openProject(id)` / `closeProject()` — shared-element morph via `getBoundingClientRect()`, kunci `body.style.overflow = 'hidden'`, listener `ESC`.
  8. `initCopyEmail()` — `navigator.clipboard.writeText()` dengan feedback `"Copied!"` / `"Failed"` selama 2000ms.