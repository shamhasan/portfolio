export const PROFILE = {
  name: "Ihtishamul Hasan",
  email: "ihtishamulhasaaan@gmail.com",
  linkedinUrl: "https://linkedin.com/in/ihtishamul-hasan",
  githubUrl: "https://github.com/shamhasan/",
  location: "Malang, ID • GMT+7",
  portraitSrc: "assets/photocard.webp"
};

export const PARTNERS = [
  "Zerra Technology",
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
    company: "Zerra Technology",
    role: {
      en: "Software Engineer (Mobile & Full-Stack)",
      id: "Software Engineer (Mobile & Full-Stack)"
    },
    period: "Oktober 2026 — Present",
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
    period: "Februari 2026 — Mei 2026",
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
    period: "Ferbruari 2026 - present",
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
    stack: ["Flutter", "Supabase"],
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
    stack: ["Flutter", "Firebase", "Android", "Kotlin", "Jetpack Compose", "Clean Architecture"],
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
  { label: "FLUTTER", icon: "assets/stickers/flutter.webp" },
  { label: "DART", icon: "assets/stickers/dart.webp" },
  { label: "KOTLIN", icon: "assets/stickers/kotlin.webp" },
  { label: "JETPACK COMPOSE", icon: "assets/stickers/jetpack_compose.webp" },
  { label: "RIVERPOD", icon: "assets/stickers/riverpod.webp" },
  { label: "BLOC", icon: "assets/stickers/bloc.webp" },
  { label: "GO", icon: "assets/stickers/go.webp" },
  { label: "GIN", icon: "assets/stickers/gin.webp" },
  { label: "GORM", icon: "assets/stickers/gorm.webp" },
  { label: "LARAVEL", icon: "assets/stickers/laravel.webp" },
  { label: "VUE 3", icon: "assets/stickers/vue.webp" },
  { label: "REACT", icon: "assets/stickers/react-ts.webp" },
  { label: "TAILWIND CSS", icon: "assets/stickers/tailwind.webp" },
  { label: "REMOTION", icon: "assets/stickers/remotion.webp" },
  { label: "POSTGRESQL", icon: "assets/stickers/postgresql.webp" },
  { label: "SQLITE", icon: "assets/stickers/sqlite.webp" },
  { label: "MYSQL", icon: "assets/stickers/mysql.webp" },
  { label: "SUPABASE", icon: "assets/stickers/supabase.webp" },
  { label: "FIREBASE", icon: "assets/stickers/firebase.webp" },
  { label: "GIT", icon: "assets/stickers/git.webp" },
  { label: "GITHUB", icon: "assets/stickers/github.webp" },
  { label: "GITLAB", icon: "assets/stickers/gitlab.webp" },
  { label: "DOCKER", icon: "assets/stickers/docker.webp" },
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