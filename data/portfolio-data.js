export const PROFILE = {
  name: "Ihtishamul Hasan",
  email: "ihtishamulhasaaan@gmail.com",
  linkedinUrl: "https://linkedin.com/in/ihtishamul-hasan",
  githubUrl: "https://github.com/shamhasan/",
  location: "Malang, ID • GMT+7",
  portraitSrc: "assets/portrait-bw.webp"
};

export const PARTNERS = [
  "Zerra Technologies",
  "PT Bejana Inovasi Global",
  "Lab MGM FILKOM UB",
  "Ardy's Barbershop"
];

export const TECH_STACK = [
  "Flutter",
  "Dart",
  "Riverpod",
  "BLoC",
  "Provider",
  "Clean Architecture",
  "Kotlin",
  "Jetpack Compose",
  "Go (Gin/GORM)",
  "React",
  "Vue 3",
  "Tailwind CSS",
  "PostgreSQL",
  "Supabase",
  "Firebase",
  "Docker"
];

export const EXPERIENCE = [
  {
    company: "Zerra Technologies",
    role: {
      en: "Software Engineer (Mobile & Full-Stack)",
      id: "Software Engineer (Mobile & Full-Stack)"
    },
    period: "2024 — Present",
    summary: {
      en: "Architecting cross-platform Flutter applications, Go (Gin/GORM) backend services, and Vue 3 admin dashboards for digital library and enterprise workflows.",
      id: "Merancang aplikasi Flutter lintas platform, layanan backend Go (Gin/GORM), dan dashboard admin Vue 3 untuk perpustakaan digital serta alur kerja enterprise."
    }
  },
  {
    company: "PT Bejana Inovasi Global",
    role: {
      en: "Mobile Application Developer",
      id: "Mobile Application Developer"
    },
    period: "2023 — 2024",
    summary: {
      en: "Delivered production Android and Flutter applications with Clean Architecture, offline-first sync, and real-time REST API integrations.",
      id: "Mengembangkan aplikasi Android dan Flutter siap produksi dengan Clean Architecture, sinkronisasi offline-first, dan integrasi REST API real-time."
    }
  },
  {
    company: "Lab MGM FILKOM UB",
    role: {
      en: "Laboratory Assistant & Mobile Mentor",
      id: "Asisten Laboratorium & Mentor Mobile"
    },
    period: "2022 — 2024",
    summary: {
      en: "Mentored undergraduate students in mobile engineering, Kotlin, Jetpack Compose, and software architecture best practices.",
      id: "Membimbing mahasiswa dalam rekayasa aplikasi mobile, Kotlin, Jetpack Compose, dan praktik terbaik arsitektur perangkat lunak."
    }
  }
];

export const PROJECTS = [
  {
    id: "ardys-barbershop",
    title: "Ardy's Barbershop",
    year: "2024",
    category: "Web App • Booking",
    tagline: {
      en: "Modern barbershop booking & queue management platform",
      id: "Platform reservasi & manajemen antrean barbershop modern"
    },
    summary: {
      en: "A streamlined booking and service showcase platform built for Ardy's Barbershop, enabling customers to pick barbers, schedule slots, and track real-time queue status.",
      id: "Platform reservasi dan etalase layanan untuk Ardy's Barbershop yang memudahkan pelanggan memilih kapster, menjadwalkan sesi, dan memantau antrean secara real-time."
    },
    stack: ["React", "Tailwind CSS", "Supabase"],
    highlights: [
      {
        title: { en: "Slot & Barber Selection", id: "Pemilihan Jadwal & Kapster" },
        desc: {
          en: "Interactive booking flow with instant availability checks and zero double-booking.",
          id: "Alur reservasi interaktif dengan pengecekan ketersediaan instan tanpa bentrok jadwal."
        }
      },
      {
        title: { en: "Responsive Editorial UI", id: "UI Editorial Responsif" },
        desc: {
          en: "Fast-loading mobile-first interface tailored for walk-in and online customers.",
          id: "Antarmuka mobile-first yang ringan untuk pelanggan walk-in maupun online."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/",
    accentClass: "text-amber-600",
    surfaceClass: "bg-slate-50",
    thumbnailSrc: "assets/projects/ardys_content.webp"
  },
  {
    id: "biblio",
    title: "Biblio",
    year: "2024",
    category: "Mobile App • Flutter",
    tagline: {
      en: "Personal reading tracker & book inventory companion",
      id: "Aplikasi pelacak bacaan & inventaris buku personal"
    },
    summary: {
      en: "A clean Flutter application for cataloging personal book collections, logging reading sessions, and visualizing yearly reading milestones.",
      id: "Aplikasi Flutter untuk mengatalogkan koleksi buku pribadi, mencatat sesi membaca, dan memvisualisasikan target bacaan tahunan."
    },
    stack: ["Flutter", "Dart", "Riverpod", "Clean Architecture"],
    highlights: [
      {
        title: { en: "Offline-First Catalog", id: "Katalog Offline-First" },
        desc: {
          en: "Instant search and filtering across personal libraries without requiring an active connection.",
          id: "Pencarian dan penyaringan instan pada koleksi pribadi tanpa bergantung pada koneksi internet."
        }
      },
      {
        title: { en: "Reading Progress Analytics", id: "Analitik Progres Bacaan" },
        desc: {
          en: "Page-by-page session tracking with clean visual summaries.",
          id: "Pelacakan sesi baca per halaman dengan ringkasan visual yang bersih."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/",
    accentClass: "text-emerald-600",
    surfaceClass: "bg-zinc-50",
    thumbnailSrc: "assets/projects/biblio.webp"
  },
  {
    id: "bukubiruku",
    title: "BukuBiruKu",
    year: "2024",
    category: "Mobile App • FinTech",
    tagline: {
      en: "Digital ledger & cashflow tracker for small businesses",
      id: "Buku kas digital & pencatat arus kas untuk UMKM"
    },
    summary: {
      en: "Designed for Indonesian MSMEs to replace paper ledgers with fast daily income/expense recording, debt reminders, and automated monthly profit summaries.",
      id: "Dirancang untuk UMKM Indonesia guna menggantikan buku kas fisik dengan pencatatan pemasukan/pengeluaran cepat, pengingat piutang, dan ringkasan laba bulanan."
    },
    stack: ["Flutter", "Dart", "BLoC", "Firebase"],
    highlights: [
      {
        title: { en: "3-Tap Transaction Entry", id: "Catat Transaksi 3 Ketukan" },
        desc: {
          en: "Optimized input flow for busy shop owners to record sales in seconds.",
          id: "Alur input ringkas agar pemilik usaha dapat mencatat penjualan dalam hitungan detik."
        }
      },
      {
        title: { en: "Automated Cashflow Reports", id: "Laporan Arus Kas Otomatis" },
        desc: {
          en: "Clear daily and monthly breakdowns with exportable summaries.",
          id: "Rincian harian dan bulanan yang jelas dengan ringkasan siap ekspor."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/",
    accentClass: "text-blue-600",
    surfaceClass: "bg-slate-50",
    thumbnailSrc: "assets/projects/bukubiruku.webp"
  },
  {
    id: "dzikra",
    title: "Dzikra",
    year: "2023",
    category: "Mobile App • Lifestyle",
    tagline: {
      en: "Minimalist daily dhikr, prayer times & reflection app",
      id: "Aplikasi dzikir harian, jadwal shalat & refleksi minimalis"
    },
    summary: {
      en: "A distraction-free spiritual companion featuring accurate prayer schedules, haptic dhikr counters, and curated morning/evening adhkar.",
      id: "Pendamping ibadah bebas distraksi dengan jadwal shalat akurat, penghitung dzikir haptik, serta kumpulan dzikir pagi dan petang."
    },
    stack: ["Kotlin", "Jetpack Compose", "Clean Architecture"],
    highlights: [
      {
        title: { en: "Tactile Haptic Counter", id: "Penghitung Haptik Taktil" },
        desc: {
          en: "Subtle vibration feedback allowing eyes-free dhikr counting.",
          id: "Umpan balik getaran halus untuk menghitung dzikir tanpa perlu melihat layar."
        }
      },
      {
        title: { en: "Zero-Clutter Typography", id: "Tipografi Bersih Tanpa Distraksi" },
        desc: {
          en: "High-contrast Arabic and translation rendering built with Jetpack Compose.",
          id: "Tampilan teks Arab dan terjemahan kontras tinggi yang dibangun dengan Jetpack Compose."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/",
    accentClass: "text-teal-600",
    surfaceClass: "bg-zinc-50",
    thumbnailSrc: "assets/projects/dzikra_content.webp"
  },
  {
    id: "stori-studio",
    title: "Stori Studio",
    year: "2024",
    category: "Web Platform • Creative",
    tagline: {
      en: "Interactive storytelling & visual content workspace",
      id: "Ruang kerja storytelling interaktif & konten visual"
    },
    summary: {
      en: "A collaborative web studio for crafting structured visual narratives, storyboards, and media-rich presentations with smooth editorial layouts.",
      id: "Studio web kolaboratif untuk menyusun narasi visual terstruktur, storyboard, dan presentasi kaya media dengan tata letak editorial."
    },
    stack: ["React", "Tailwind CSS", "Go (Gin/GORM)", "PostgreSQL"],
    highlights: [
      {
        title: { en: "Modular Story Blocks", id: "Blok Cerita Modular" },
        desc: {
          en: "Drag-and-reorder narrative blocks with live preview rendering.",
          id: "Susun dan atur ulang blok narasi dengan pratinjau langsung."
        }
      },
      {
        title: { en: "High-Speed Go Backend", id: "Backend Go Berperforma Tinggi" },
        desc: {
          en: "Low-latency APIs backed by PostgreSQL for reliable asset and draft persistence.",
          id: "API berlatensi rendah dengan PostgreSQL untuk penyimpanan draf dan aset yang andal."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/",
    accentClass: "text-violet-600",
    surfaceClass: "bg-slate-50",
    thumbnailSrc: "assets/projects/stori_content.webp"
  },
  {
    id: "zerra-digital-library",
    title: "Zerra Digital Library",
    year: "2025",
    category: "Full-Stack • Enterprise",
    tagline: {
      en: "End-to-end digital library ecosystem with admin & reader apps",
      id: "Ekosistem perpustakaan digital menyeluruh dengan aplikasi pembaca & admin"
    },
    summary: {
      en: "A complete digital library platform engineered at Zerra Technologies, combining a high-concurrency Go backend, a Vue 3 administrative portal, and a cross-platform reader experience.",
      id: "Platform perpustakaan digital lengkap yang dikembangkan di Zerra Technologies, menggabungkan backend Go berkonkurensi tinggi, portal admin Vue 3, dan pengalaman baca lintas platform."
    },
    stack: ["Go (Gin/GORM)", "Vue 3", "PostgreSQL", "Flutter", "Docker"],
    highlights: [
      {
        title: { en: "Unified Multi-Client Architecture", id: "Arsitektur Multi-Klien Terpadu" },
        desc: {
          en: "Shared RESTful contracts serving web admin operators and mobile readers seamlessly.",
          id: "Kontrak RESTful terpadu yang melayani operator admin web dan pembaca mobile secara mulus."
        }
      },
      {
        title: { en: "Role-Based Catalog & Lending", id: "Katalog & Peminjaman Berbasis Peran" },
        desc: {
          en: "Granular access control, borrowing queues, and real-time inventory analytics.",
          id: "Kontrol akses granular, antrean peminjaman, dan analitik inventaris real-time."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/",
    accentClass: "text-zinc-900",
    surfaceClass: "bg-white",
    thumbnailSrc: "assets/projects/zerra_digital_library.webp"
  }
];

export const CORE_STACK = [
  {
    label: "FLUTTER",
    svg: '<path d="M14.314 0L2.3 12 6 15.7 21.686 0H14.314zM14.314 12.3L9.629 17 6 13.371l4.686-4.686h7.371l-3.743 3.615zM14.314 16.7L19 12h-7.371L6.943 16.7H14.314z" />',
  },
  {
    label: "DART",
    svg: '<path d="M4.2 14.8 1.5 12l4.8-8.7L14.2 2l5.6 5.6 2.7 12.5-2.7 2.4-12.5-2.7-3.1-5z" />',
  },
  {
    label: "KOTLIN",
    svg: '<path d="M2 2h20L12 12l10 10H2V2z" />',
  },
  {
    label: "JETPACK COMPOSE",
    stroke: true,
    svg: '<rect x="4" y="4" width="16" height="16" rx="4" /><path d="M9 12h6M12 9v6" />',
  },
  {
    label: "RIVERPOD",
    stroke: true,
    svg: '<path d="M12 3c4.5 5 7 8.4 7 11.5a7 7 0 0 1-14 0C5 11.4 7.5 8 12 3z" />',
  },
  {
    label: "BLOC",
    stroke: true,
    svg: '<path d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5z" />',
  },
  {
    label: "GO",
    stroke: true,
    svg: '<rect x="3" y="6.5" width="18" height="11" rx="5.5" /><circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none" />',
  },
  {
    label: "GIN",
    stroke: true,
    svg: '<path d="M6 4h12l-4.5 7.5V19h3v1.5h-9V19h3v-7.5L6 4z" />',
  },
  {
    label: "GORM",
    badge: "ORM",
  },
  {
    label: "LARAVEL",
    stroke: true,
    svg: '<path d="M3.5 6.5 8.5 4l5 2.5v5.5l-5 2.5-5-2.5V6.5zm7 6.5 5-2.5 5 2.5v5.5l-5 2.5-5-2.5V13z" />',
  },
  {
    label: "VUE 3",
    svg: '<path d="M2 3h4.2L12 12.8 17.8 3H22L12 20.4 2 3zm4.8 0h2.8L12 7.3 14.4 3h2.8L12 12.1 6.8 3z" />',
  },
  {
    label: "REACT",
    stroke: true,
    svg: '<circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />',
  },
  {
    label: "TAILWIND CSS",
    stroke: true,
    svg: '<path d="M6.5 11.5C7.8 8.3 10 6.7 13.1 6.7c2.6 0 4 1.3 4.8 3.8-1.2-1.1-2.5-1.5-3.9-1.1-1.4.4-2.3 1.7-3.1 3-1.2 1.9-2.8 3.1-5.4 3.1-2 0-3.3-.9-4-2.7 1.1.8 2.3 1 3.7.6 1-.3 1.7-1 2.3-2z" />',
  },
  {
    label: "REMOTION",
    stroke: true,
    svg: '<circle cx="12" cy="12" r="8.5" /><path d="m10 8.8 5.5 3.2L10 15.2V8.8z" fill="currentColor" stroke="none" />',
  },
  {
    label: "POSTGRESQL",
    stroke: true,
    svg: '<path d="M12 3.5c4.4 0 7.5 2.7 7.5 6.8 0 3-1.5 5.4-3.6 6.8v3.4h-2.5v-2.4h-2.8v2.4H8.1v-3.5C5.9 15.6 4.5 13.2 4.5 10.3c0-4.1 3.1-6.8 7.5-6.8z" />',
  },
  {
    label: "SQLITE",
    stroke: true,
    svg: '<ellipse cx="12" cy="6.5" rx="7.5" ry="3" /><path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" />',
  },
  {
    label: "MYSQL",
    stroke: true,
    svg: '<path d="M4 17.5c2.2-5.5 5.4-10.5 9.5-12.5 2.3 1.8 4.6 5.2 6.5 12.5M7.5 14.5h9" />',
  },
  {
    label: "SUPABASE",
    svg: '<path d="M13.2 2.2 4.5 14.1h7.3l-1 7.7 8.7-11.9h-7.3l1-7.7z" />',
  },
  {
    label: "FIREBASE",
    stroke: true,
    svg: '<path d="M5.5 19.5 8 4.5l4.2 5.4L15 6.2l3.5 13.3L12 22l-6.5-2.5z" />',
  },
  {
    label: "GIT",
    stroke: true,
    svg: '<path d="M12 3 21 12l-9 9-9-9 9-9z" /><circle cx="12" cy="8.5" r="1.4" fill="currentColor" stroke="none" /><circle cx="12" cy="15.5" r="1.4" fill="currentColor" stroke="none" /><path d="M12 9.9v4.2" />',
  },
  {
    label: "GITHUB",
    svg: '<path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />',
  },
  {
    label: "GITLAB",
    stroke: true,
    svg: '<path d="m12 20.5 8.5-6.2-2.6-8.3-2.3 5.2H8.4L6.1 6l-2.6 8.3 8.5 6.2z" />',
  },
  {
    label: "DOCKER",
    stroke: true,
    svg: '<path d="M3 13.5c0 4.2 3.1 6.5 8.2 6.5 5.4 0 9.1-2.6 10.3-7.2-1.2-.5-2.5-.4-3.5.2V9.5h-3.2V6.5h-3.2v3H8.2v3H3z" />',
  },
];

export const UI_COPY = {
  en: {
    navWork: "WORK",
    navAbout: "ABOUT",
    navCta: "LET'S CHAT",
    heroTitle: "SOFTWARE ENGINEER",
    heroCaptionLine1: "Building resilient mobile & full-stack products",
    heroCaptionLine2: "with clean architecture and sharp editorial craft.",
    partnersLabel: "TRUSTED BY TEAMS & PARTNERS",
    workEyebrow: "SELECTED WORKS (06)",
    workHint: "Hover to inspect • Click to expand",
    modalBack: "Back",
    modalVisit: "View on GitHub",
    modalHighlights: "Key Highlights",
    modalStack: "Tech Stack",
    aboutEyebrow: "ABOUT",
    aboutHeading: "Engineering clarity from mobile UI to backend systems.",
    aboutBio:
      "I'm Ihtishamul Hasan — a Software Engineer based in Malang, Indonesia. I specialize in Flutter, Kotlin, Go, and modern web interfaces, bridging product design with reliable, maintainable systems.",
    cap1Title: "Mobile Engineering",
    cap1Desc:
      "Production Flutter & Kotlin apps with Clean Architecture, Riverpod/BLoC, and offline-first reliability.",
    cap2Title: "Full-Stack & FDE",
    cap2Desc:
      "End-to-end delivery from Go (Gin/GORM) & PostgreSQL APIs to responsive React/Vue 3 dashboards.",
    expHeading: "Experience",
    stackHeading: "Core Stack",
    contactBadge: "Available for select engineering roles & collaborations",
    contactHeading: "Let's build something",
    contactHeadingItalic: "remarkably solid.",
    contactCta: "Connect on LinkedIn",
    footerStatus: "Open for engineering collaborations",
    footerLocation: "Malang, ID • GMT+7",
    footerCopy: "Copy",
    footerCopied: "Copied!",
    footerCopyFailed: "Failed",
    footerCopyright: "© 2026 Ihtishamul Hasan. Crafted with Vanilla HTML, CSS & JS.",
    workGithubCta: "Explore more on GitHub",
  },
  id: {
    navWork: "KARYA",
    navAbout: "TENTANG",
    navCta: "MARI DISKUSI",
    heroTitle: "SOFTWARE ENGINEER",
    heroCaptionLine1: "Membangun produk mobile & full-stack yang tangguh",
    heroCaptionLine2: "dengan arsitektur bersih dan presisi editorial.",
    partnersLabel: "DIPERCAYA OLEH TIM & MITRA",
    workEyebrow: "KARYA PILIHAN (06)",
    workHint: "Arahkan kursor • Klik untuk detail",
    modalBack: "Kembali",
    modalVisit: "Lihat di GitHub",
    modalHighlights: "Poin Utama",
    modalStack: "Teknologi",
    aboutEyebrow: "TENTANG",
    aboutHeading: "Kejelasan rekayasa dari UI mobile hingga sistem backend.",
    aboutBio:
      "Saya Ihtishamul Hasan — Software Engineer yang berbasis di Malang, Indonesia. Berfokus pada Flutter, Kotlin, Go, dan antarmuka web modern untuk menjembatani desain produk dengan sistem yang andal.",
    cap1Title: "Rekayasa Mobile",
    cap1Desc:
      "Aplikasi Flutter & Kotlin siap produksi dengan Clean Architecture, Riverpod/BLoC, dan keandalan offline-first.",
    cap2Title: "Full-Stack & FDE",
    cap2Desc:
      "Pengembangan menyeluruh dari API Go (Gin/GORM) & PostgreSQL hingga dashboard React/Vue 3 yang responsif.",
    expHeading: "Pengalaman",
    stackHeading: "Teknologi Inti",
    contactBadge: "Tersedia untuk peran engineering & kolaborasi terpilih",
    contactHeading: "Mari bangun sesuatu yang",
    contactHeadingItalic: "benar-benar solid.",
    contactCta: "Terhubung di LinkedIn",
    footerStatus: "Terbuka untuk kolaborasi engineering",
    footerLocation: "Malang, ID • GMT+7",
    footerCopy: "Salin",
    footerCopied: "Tersalin!",
    footerCopyFailed: "Gagal",
    footerCopyright: "© 2026 Ihtishamul Hasan. Dibangun dengan HTML, CSS & JS Murni.",
    workGithubCta: "Lihat proyek lainnya di GitHub",
  }
};