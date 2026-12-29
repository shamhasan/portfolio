# Architectural & Product Decisions

- **D-01 (Color Correction):** Used `#0b0b0c` from the HTML prototype as `--bg` instead of `#0b0bec` (typo in PRD PDF).
- **D-02 (Vanilla Stack):** Pure HTML5 + Tailwind CSS (CDN) + Vanilla JS ES6+ for zero-build GitHub Pages deployment.
- **D-03 (No `mailto:`):** Primary CTA routes to LinkedIn; email `ihtishamulhasaaan@gmail.com` is copy-to-clipboard only.
- **D-04 (Fallback GitHub URL):** All project external links default to `https://github.com/shamhasan/` until individual repo/demo URLs are assigned.
- **D-05 (Dummy Assets for v1):** Placeholder images are acceptable for v1 launch; real `.webp` screenshots and portrait will replace them later.
- **D-06 (6 Projects, No FioKana):** Stack scaled from prototype's 4 cards to 6 cards (`data-layer="0..5"`): Ardy's Barbershop, Biblio, BukuBiruKu, Dzikra, Stori Studio, Zerra Digital Library.