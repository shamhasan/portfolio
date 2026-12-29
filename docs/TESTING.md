# Testing & QA Checklist

- **Language Toggle (`F-01`, `F-10`):** Fresh load without `localStorage` renders `EN`. Toggle to `ID` translates all sections (Header, Hero, 6 cards, modal, About, Experience, Contact, Footer). Refresh keeps `ID`.
- **Document Rack (`F-04`, `F-05`):** All 6 projects render without `FioKana`. Hovering any card lifts it `-12px` without altering `z-index`. All `.doc-header` stay sharp (`blur-none`).
- **Shared-Element Modal (`F-06`):** Clicking each of the 6 cards opens `#detail-view` with its own data. Closing via `Back` or `ESC` returns smoothly and restores `body` scrolling.
- **Contact & Footer (`F-08`, `F-09`):** No `mailto:` exists in DOM. 3D Metallic CTA opens LinkedIn in new tab. Copy pill copies `ihtishamulhasaaan@gmail.com` and shows `"Copied!"`. GitHub icon opens `https://github.com/shamhasan/`.
- **About & Reduced Motion (`F-07`, NFR-03):** Scrolling away and back to `#about` replays curtain reveal. Enabling `prefers-reduced-motion: reduce` stops keyframe animations.
- **Responsive (`NFR-04`):** Check `360px`, `768px`, and `1440px` — zero horizontal overflow, hero `SOFTWARE ENGINEER` stays 1 line.