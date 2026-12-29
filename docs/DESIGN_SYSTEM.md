# Design System (Extracted 1:1 from HTML Prototype)

## Color Tokens
- `--bg`: `#0b0b0c` (latar utama; mengoreksi typo OCR `#0b0bec` di PDF)
- Dark surface: `#141416` / `rgba(255, 255, 255, 0.04)`
- Light card surfaces: `#ffffff`, `#f8fafc` (`slate-50`), `#fafafa` (`zinc-50`)
- Text on dark: `#f4f4f5` (`zinc-100`), `#a1a1aa` (`zinc-400`), `#71717a` (`zinc-500`)
- Text on light: `#09090b` (`zinc-950`), `#52525b` (`zinc-600`)
- Status emerald: `#34d399` (`emerald-400`)
- Accent blue (BukuBiruKu): `#2563eb` / `#60a5fa`
- Orbital wave colors: Blue `#3b82f6` (`outer`), Orange `#f97316` (`mid`), Red `#ef4444` (`inner`)

## Typography
- Display / UI / Body: `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
  - Hero H1: `font-black`, uppercase, `whitespace-nowrap`, `clamp(1.85rem, 7.3vw, 7.4rem)`, `tracking-[-0.04em]`
- Footer editorial italic: `'Instrument Serif', Georgia, serif`, italic, `text-xl md:text-2xl`

## Textures & Patterns
- Film grain SVG fixed overlay: `opacity: 0.035`, `z-index: 50`, `pointer-events: none`
- Hero grid: `36px × 36px`, `rgba(255,255,255,0.05)` + radial mask
- Footer grid: `28px × 28px`, `rgba(255,255,255,0.045)`

## Motion & Physics
- Easing: `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`
- Overhead spotlight: `spotlight-rise 2.2s var(--ease-out-expo) forwards`
- Document rack: `perspective: 1400px; perspective-origin: 50% 0%;`
  - Default tilt: `rotateX(-13deg)` with progressive scale from back (`z-10`) to front (`z-60`)
  - `.doc-header`: `filter: none !important; opacity: 1 !important;`
  - `.doc-body`: blur `4px -> 0px` from back to front; hovered card lifts `translateY(-12px)` without altering `z-index`
- Marquee: partner `26s linear infinite`, tech stack `36s linear infinite`, pause on hover
- About curtain reveal: `clip-path: inset(100% 0 0 0 round 1rem)` -> `inset(0 0 0 0 round 1rem)` (`0.9s`)
- 3D Metallic CTA: linear white-to-zinc gradient + top specular bevel + diagonal hover shine sweep
- Footer orbital rings: monochrome gray default; hover triggers staggered `wave-outer` (`0s`), `wave-mid` (`0.25s`), `wave-inner` (`0.5s`)
- Accessibility: `@media (prefers-reduced-motion: reduce)` disables all keyframe animations & minimizes transitions to `0.01ms`.