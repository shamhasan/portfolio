# PRD: Personal Portfolio Web (Vanilla Edition)

- **Version:** 1.1 (Updated with resolved TBDs)
- **Date:** 2026-12-28
- **Status:** Approved for Implementation
- **Hosting:** GitHub Pages (Static)

## Functional Requirements (IDs)
- **F-01 (Must):** Header 3-titik — Brand (`Ihtishamul Hasan`), nav (`WORK`, `ABOUT`), toggle bahasa `EN / ID` (default `EN`), CTA `LET'S CHAT` scroll ke `#contact`.
- **F-02 (Must):** Sticky Hero — `SOFTWARE ENGINEER` 1 baris (`clamp()`), caption 2 baris, overhead spotlight CSS, grid `36px`, infinite marquee partner (`Zerra Technologies`, `PT Bejana Inovasi Global`, `Lab MGM FILKOM UB`, `Ardy's Barbershop`).
- **F-03 (Must):** Scroll Rise-Over — saat scroll, Rak Dokumen naik menutupi hero sementara `opacity` & `scale` hero turun halus ke `0`.
- **F-04 (Must):** Rak Dokumen 6 proyek *back-to-front* putih dengan ambient glow: (1) **Ardy's Barbershop**, (2) **Biblio**, (3) **BukuBiruKu**, (4) **Dzikra**, (5) **Stori Studio**, (6) **Zerra Digital Library**.
- **F-05 (Must):** Depth-of-field blur & hover — `.doc-header` selalu tajam (`blur-none`), hanya `.doc-body` yang blur; saat hover naik `translateY(-12px)` tanpa mengubah `z-index`.
- **F-06 (Must):** Shared-element modal (`getBoundingClientRect`) untuk **semua 6 kartu proyek**; tutup via tombol `Back` atau `ESC`.
- **F-07 (Must):** Section `About` — foto siluet B&W dengan *curtain reveal* (`clip-path`) yang terputar ulang tiap masuk viewport, narasi positioning, 2 kartu kapabilitas inti, *Experience Timeline* (Zerra, PT Bejana Inovasi Global, Lab MGM FILKOM UB, BEM FILKOM UB), dan *Tech Stack Carousel* monokrom (tanpa TypeScript).
- **F-08 (Must):** Section `Contact` — availability badge + tombol **3D Metallic CTA** menuju LinkedIn (`https://linkedin.com/in/ihtishamul-hasan`) di tab baru (`noopener,noreferrer`), **bukan `mailto:`**.
- **F-09 (Must):** Minimal Two-Column Grid Footer — kiri: status kolaborasi + pill email `ihtishamulhasaaan@gmail.com` dengan tombol Copy (`"Copied!"` / `"Failed"`); kanan: ikon sosial bulat (LinkedIn & GitHub `https://github.com/shamhasan/`). Di bawahnya orbital rings abu-abu monokrom yang menyala berurutan (*outer -> mid -> inner*) saat footer di-hover.
- **F-10 (Should):** Simpan pilihan bahasa (`en` / `id`) di `localStorage`.
- **F-11 (Could):** Tautan unduh CV PDF terbaru (opsional, tidak wajib di v1).

## Business Rules
- **BR-01:** Tanpa `mailto:`. Kontak primer ke LinkedIn, email hanya copy-to-clipboard.
- **BR-02:** Tidak mencantumkan `TypeScript` di Tech Stack maupun deskripsi keahlian.
- **BR-03:** Penamaan konsisten: `Stori Studio`, `Ardy's Barbershop`, `BukuBiruKu`, `Biblio`, `Dzikra`, `Zerra Digital Library`. Jangan tampilkan nama repo internal dalam tanda kurung pada Zerra Digital Library.
- **BR-04:** `FioKana` dihapus dari kartu proyek dan marquee partner.
- **BR-05:** Bahasa default kunjungan pertama wajib `EN`.