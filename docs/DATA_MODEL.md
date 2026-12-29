# Data Model (`data/portfolio-data.js`)

```js
const PROFILE = {
  name: "Ihtishamul Hasan",
  email: "ihtishamulhasaaan@gmail.com",
  linkedinUrl: "[https://linkedin.com/in/ihtishamul-hasan](https://linkedin.com/in/ihtishamul-hasan)",
  githubUrl: "[https://github.com/shamhasan/](https://github.com/shamhasan/)",
  location: "Malang, ID • GMT+7",
  portraitSrc: "assets/portrait-bw.webp" // dummy placeholder for v1
};

const PARTNERS = [
  "Zerra Technologies",
  "PT Bejana Inovasi Global",
  "Lab MGM FILKOM UB",
  "Ardy's Barbershop"
];

// 6 mandatory projects — NO FioKana
// Each entry: { id, title, year, category, tagline: {en, id}, summary: {en, id}, stack: [], highlights: [{title: {en,id}, desc: {en,id}}], externalUrl, accentClass, surfaceClass, thumbnailSrc }
const PROJECTS = [
  // 1. Ardy's Barbershop ([https://github.com/shamhasan/](https://github.com/shamhasan/))
  // 2. Biblio ([https://github.com/shamhasan/](https://github.com/shamhasan/))
  // 3. BukuBiruKu ([https://github.com/shamhasan/](https://github.com/shamhasan/))
  // 4. Dzikra ([https://github.com/shamhasan/](https://github.com/shamhasan/))
  // 5. Stori Studio ([https://github.com/shamhasan/](https://github.com/shamhasan/))
  // 6. Zerra Digital Library ([https://github.com/shamhasan/](https://github.com/shamhasan/) — NO internal repo names in description)
];

// 4 experience entries: Zerra Technologies, PT Bejana Inovasi Global, Lab MGM FILKOM UB, BEM FILKOM UB
const EXPERIENCE = [ /* { company, role: {en,id}, period, summary: {en,id} } */ ];

// NO TypeScript allowed
const TECH_STACK = [
  "Flutter", "Dart", "Riverpod", "BLoC", "Provider", "Clean Architecture",
  "Kotlin", "Jetpack Compose", "Go (Gin/GORM)", "React", "Vue 3",
  "Tailwind CSS", "PostgreSQL", "Supabase", "Firebase", "Docker"
];
```