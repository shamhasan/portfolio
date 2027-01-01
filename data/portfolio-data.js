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

export const EXPERIENCE = [
  {
    company: "Zerra Technology",
    role: {
      en: "Software Engineer (Mobile & Full-Stack • Contract)",
      id: "Software Engineer (Mobile & Full-Stack • Kontrak)"
    },
    period: {
      en: "Oct 2026 — Present",
      id: "Okt 2026 — Sekarang"
    },
    summary: {
      en: "Building cross-platform Flutter mobile features, Go (Gin/GORM) REST APIs, and React/TypeScript admin workflows with CI/CD.",
      id: "Mengembangkan fitur mobile Flutter lintas platform, REST API Go (Gin/GORM), dan alur admin React/TypeScript beserta CI/CD."
    }
  },
  {
    company: "PT Bejana Inovasi Global",
    role: {
      en: "Mobile Application Developer (Internship)",
      id: "Mobile Application Developer (Magang)"
    },
    period: {
      en: "Feb 2026 — Jun 2026",
      id: "Feb 2026 — Jun 2026"
    },
    summary: {
      en: "Delivered Flutter mobile features across the Stori Studio ecosystem with Clean Architecture and hardware/API integrations.",
      id: "Mengembangkan fitur mobile Flutter di ekosistem Stori Studio dengan Clean Architecture serta integrasi API dan perangkat."
    }
  },
  {
    company: "Lab MGM FILKOM UB",
    role: {
      en: "Laboratory Assistant & Mobile Mentor",
      id: "Asisten Laboratorium & Mentor Mobile"
    },
    period: {
      en: "Feb 2026 — Present",
      id: "Feb 2026 — Sekarang"
    },
    summary: {
      en: "Mentoring undergraduate students in mobile engineering, Kotlin, Jetpack Compose, and software architecture best practices.",
      id: "Membimbing mahasiswa dalam rekayasa aplikasi mobile, Kotlin, Jetpack Compose, dan praktik terbaik arsitektur perangkat lunak."
    }
  }
];

export const PROJECTS = [
  {
    id: "ardys-barbershop",
    title: "Ardy's Barbershop",
    year: "2026",
    category: "Flutter Web • Booking",
    tagline: {
      en: "Barbershop booking & queue management web app",
      id: "Aplikasi web reservasi & manajemen antrean barbershop"
    },
    summary: {
      en: "A Flutter Web booking and service showcase platform for Ardy's Barbershop, supporting customer scheduling, barber selection, and operational tracking.",
      id: "Platform reservasi dan etalase layanan berbasis Flutter Web untuk Ardy's Barbershop dengan pemilihan jadwal, kapster, dan pelacakan operasional."
    },
    stack: ["Flutter", "Supabase"],
    highlights: [
      {
        title: { en: "Slot & Barber Selection", id: "Pemilihan Jadwal & Kapster" },
        desc: {
          en: "Interactive booking flow structured around session availability and barber assignment.",
          id: "Alur reservasi interaktif yang disusun mengikuti ketersediaan sesi dan penugasan kapster."
        }
      },
      {
        title: { en: "Responsive Web Delivery", id: "Pengiriman Web Responsif" },
        desc: {
          en: "Flutter Web interface tailored for customers accessing services from mobile or desktop browsers.",
          id: "Antarmuka Flutter Web yang disesuaikan untuk akses pelanggan di browser mobile maupun desktop."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/barber_app",
    liveUrl: "https://ardysbarbershop.netlify.app/",
    accentClass: "text-amber-600",
    surfaceClass: "bg-slate-50",
    thumbnailSrc: "assets/projects/ardys_content.webp"
  },
  {
    id: "biblio",
    title: "Biblio",
    year: "2026",
    category: "Mobile App • Flutter",
    tagline: {
      en: "Personal reading tracker & book inventory companion",
      id: "Aplikasi pelacak bacaan & inventaris buku personal"
    },
    summary: {
      en: "A Flutter application for cataloging personal book collections, logging reading sessions, and managing book inventory workflows.",
      id: "Aplikasi Flutter untuk mengatalogkan koleksi buku pribadi, mencatat sesi membaca, dan mengelola alur inventaris buku."
    },
    stack: ["Flutter", "Dart", "Riverpod", "Clean Architecture"],
    highlights: [
      {
        title: { en: "Offline-First Catalog", id: "Katalog Offline-First" },
        desc: {
          en: "Local-first browsing and filtering across personal libraries without requiring constant connectivity.",
          id: "Penelusuran dan penyaringan lokal pada koleksi pribadi tanpa bergantung pada koneksi terus-menerus."
        }
      },
      {
        title: { en: "Reading Progress Tracking", id: "Pelacakan Progres Bacaan" },
        desc: {
          en: "Structured reading logs and status summaries for ongoing and completed books.",
          id: "Catatan progres baca dan ringkasan status untuk buku yang sedang maupun selesai dibaca."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/biblio-project",
    liveUrl: "https://shamhasan.github.io/biblio-project/",
    accentClass: "text-emerald-600",
    surfaceClass: "bg-zinc-50",
    thumbnailSrc: "assets/projects/biblio.webp"
  },
  {
    id: "bukubiruku",
    title: "BukuBiruKu",
    year: "2025",
    category: "Mobile App • FinTech",
    tagline: {
      en: "Digital ledger & cashflow tracker for small businesses",
      id: "Buku kas digital & pencatat arus kas untuk UMKM"
    },
    summary: {
      en: "A Flutter mobile ledger built for recording daily transactions, tracking balances, and reviewing periodic cashflow summaries.",
      id: "Buku kas mobile berbasis Flutter untuk mencatat transaksi harian, memantau saldo, dan meninjau ringkasan arus kas berkala."
    },
    stack: ["Flutter", "Dart", "BLoC", "Firebase"],
    highlights: [
      {
        title: { en: "Fast Transaction Entry", id: "Input Transaksi Cepat" },
        desc: {
          en: "Streamlined entry forms focused on low-friction daily income and expense logging.",
          id: "Form pencatatan ringkas yang fokus pada input pemasukan dan pengeluaran harian."
        }
      },
      {
        title: { en: "Cashflow Summaries", id: "Ringkasan Arus Kas" },
        desc: {
          en: "Organized periodic views to inspect balances and historical movement.",
          id: "Tampilan periodik yang terstruktur untuk memeriksa saldo dan riwayat mutasi."
        }
      }
    ],
    externalUrl: "https://github.com/shamhasan/bukubiruku",
    liveUrl: "https://shamhasan.github.io/bukubiruku/",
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
      en: "A distraction-free spiritual companion featuring prayer schedules, dhikr counters, and curated daily adhkar.",
      id: "Pendamping ibadah bebas distraksi dengan jadwal shalat, penghitung dzikir, serta kumpulan dzikir harian."
    },
    stack: ["Flutter", "Kotlin", "Jetpack Compose"],
    highlights: [
      {
        title: { en: "Tactile Counter Flow", id: "Alur Penghitung Taktil" },
        desc: {
          en: "Focused counter interactions designed for comfortable repeat sessions.",
          id: "Interaksi penghitung terfokus yang dirancang untuk sesi berulang yang nyaman."
        }
      },
      {
        title: { en: "Clean Reading Layout", id: "Tata Letak Baca Bersih" },
        desc: {
          en: "Readable typography and structured sections across Flutter and Jetpack Compose UI work.",
          id: "Tipografi mudah dibaca dan pembagian seksi yang rapi pada UI Flutter serta Jetpack Compose."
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
    year: "2026",
    category: "Mobile App • Flutter",
    tagline: {
      en: "Flutter mobile suite for photo sessions & print workflows",
      id: "Rangkaian aplikasi mobile Flutter untuk sesi foto & alur cetak"
    },
    summary: {
      en: "Mobile Flutter engineering across the Stori Studio suite, covering session flows, media editing, and device-connected output.",
      id: "Pengembangan mobile Flutter di ekosistem Stori Studio yang mencakup alur sesi, penyuntingan media, dan output terhubung perangkat."
    },
    stack: ["Flutter", "Dart"],
    highlights: [
      {
        title: { en: "Multi-App Mobile Flows", id: "Alur Mobile Multi-Aplikasi" },
        desc: {
          en: "Consistent Flutter UI and state handling across capture, gallery, and booth experiences.",
          id: "UI Flutter dan pengelolaan state yang konsisten pada alur tangkapan, galeri, dan booth."
        }
      },
      {
        title: { en: "Device & Media Pipeline", id: "Pipeline Perangkat & Media" },
        desc: {
          en: "Image processing and output handling built for dependable on-site sessions.",
          id: "Pemrosesan gambar dan penanganan output yang disiapkan untuk sesi di lapangan."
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
    year: "2026",
    category: "Full-Stack • Enterprise",
    tagline: {
      en: "Digital library ecosystem with admin portal, API & mobile reader",
      id: "Ekosistem perpustakaan digital dengan portal admin, API & pembaca mobile"
    },
    summary: {
      en: "Digital library platform work at Zerra Technology, connecting Go (Gin/GORM) backend services, a React/TypeScript admin portal, and Flutter mobile experiences.",
      id: "Pengembangan platform perpustakaan digital di Zerra Technology yang menghubungkan layanan backend Go (Gin/GORM), portal admin React/TypeScript, dan aplikasi mobile Flutter."
    },
    stack: ["Go (Gin/GORM)", "React", "TypeScript", "PostgreSQL", "Flutter", "Docker"],
    highlights: [
      {
        title: { en: "API & Admin Integration", id: "Integrasi API & Admin" },
        desc: {
          en: "REST endpoints, relational data modeling, and administrative workflows for catalog operations.",
          id: "Endpoint REST, pemodelan data relasional, dan alur administrasi untuk operasional katalog."
        }
      },
      {
        title: { en: "Reader & Asset Workflows", id: "Alur Pembaca & Aset" },
        desc: {
          en: "Reading progress synchronization and multi-asset upload support across client surfaces.",
          id: "Sinkronisasi progres baca serta dukungan unggah multi-aset di sisi klien."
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
  { label: "DOCKER", icon: "assets/stickers/docker.webp" }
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
    workGithubCta: "Explore more on GitHub"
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
    workGithubCta: "Lihat proyek lainnya di GitHub"
  }
};