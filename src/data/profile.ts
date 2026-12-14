export const profile = {
  name: "Damar Tyaga Wistara", short: "DAMAR TYAGA WISTARA", tagline: "Building web apps in Malang, shooting stages and streets with a camera.",
  label: "INFORMATICS · UNIVERSITAS BRAWIJAYA",
  intro: "Informatics Engineering student at Universitas Brawijaya. I build responsive web apps and UI/UX, and spend my weekends photographing concerts, cars, and coastal sunsets.",
  location: "Malang, East Java",
  email: "damartyaga@student.ub.ac.id",
  instagram: "https://www.instagram.com/agawstr/",
  github: "https://github.com/agawstr",
  linkedin: "https://www.linkedin.com/in/damar-tyaga-wistara-765353256/",
  portrait: "/images/profile/IMG_0293.jpg",
};
export const tools = {
  "Web & Frontend": ["HTML5", "CSS3", "JavaScript", "TypeScript", "Next.js", "React", "Tailwind CSS", "Radix UI", "Framer Motion", "PWA"],
  "Mobile & Backend": ["Kotlin", "Jetpack Compose", "FastAPI", "REST API"],
  "Tools": ["Git", "GitHub", "Vercel"],
  "Design & Editing": ["Figma", "Adobe Lightroom", "CapCut"],
};
export const interests = {
  Technology: ["Web Development", "Frontend Development", "UI/UX Design & Accessibility", "Application Development", "Exploring New Technologies"],
  "Visual Storytelling": ["Event & Concert Photography", "Landscape Photography", "Automotive Photography", "Candid Photography", "Photo & Video Editing"],
};
export const education = [
  { school: "Universitas Brawijaya", detail: "B.Sc. Informatics Engineering, Faculty of Computer Science (FILKOM)", period: "Aug 2024 – Present",
    notes: ["GPA 3.73 / 4.00", "Relevant courses: Web Application Development, Human-Computer Interaction, Software Engineering, Mobile Application Development"] },
  { school: "SMA Labschool Cibubur", detail: "Natural Sciences (MIPA)", period: "2021 – 2024", notes: ["TOEFL ITP 607 (LBI FIB UI, 2023)"] },
  { school: "SMP Labschool Cibubur", detail: "", period: "2018 – 2021", notes: [] },
];
export type ExperienceItem = {
  id: string;
  period: string;
  role: string;
  org: string;
  points: string[];
  link?: { label: string; href: string };
  // Siap diisi 2-4 foto dokumentasi: taruh file di public/images/experience/<id>/
  // lalu tambah { src: "/images/experience/<id>/01.jpg", alt: "Keterangan foto", pos?: "object-center" }
  photos: { src: string; alt: string; pos?: string }[];
};

export const experience: ExperienceItem[] = [
  {
    id: "mmd-2026",
    period: "2026",
    role: "Documentation Division (PDD) Member",
    org: "Mahasiswa Membangun Desa (MMD) FILKOM UB 2026 — Group 29 · Desa Genengan, Doko, Blitar Regency",
    points: [
      "Captured photo and video documentation for Group 29 community service programs, including AI & digital literacy education and the AKSARA village document automation initiative.",
      "Curated, edited, and archived visual assets for faculty publication and reporting.",
    ],
    link: {
      label: "FILKOM UB News Coverage",
      href: "https://filkom.ub.ac.id/2026/08/05/monev-mmd-kelompok-29-filkom-ub-di-desa-genengan-kawal-edukasi-literasi-digital-ai-dan-aplikasi-aksara/",
    },
    photos: [
      { src: "/images/experience/mmd-2026/01.jpg", alt: "MMD FILKOM UB 2026 Group 29 — Documentation Division (PDD) team in Desa Genengan, Blitar" },
      { src: "/images/experience/mmd-2026/02.jpg", alt: "MMD FILKOM UB 2026 Group 29 — Community service program in Desa Genengan, Blitar" },
      { src: "/images/experience/mmd-2026/03.jpg", alt: "MMD FILKOM UB 2026 Group 29 — Coordination with Desa Genengan village officials" },
      { src: "/images/experience/mmd-2026/04.jpg", alt: "MMD FILKOM UB 2026 Group 29 — Digital & AI literacy session with elementary students in Desa Genengan", pos: "object-center" },
    ],
  },
  {
    id: "intriva-2025",
    period: "2025",
    role: "Public Relations Staff",
    org: "INTRIVIA 2025 — Department of Informatics Engineering Orientation (HMDTIF), FILKOM UB",
    points: [
      "Supported internal and external communication for the Department of Informatics Engineering orientation program.",
      "Assisted in sharing event information and coordinating inquiries with participants.",
    ],
    photos: [
      { src: "/images/experience/intriva-2025/01.jpg", alt: "INTRIVIA 2025 — Public Relations team, Department of Informatics Engineering, FILKOM UB" },
      { src: "/images/experience/intriva-2025/02.jpg", alt: "INTRIVIA 2025 — Department of Informatics Engineering orientation documentation", pos: "object-[50%_75%]" },
      { src: "/images/experience/intriva-2025/03.jpg", alt: "INTRIVIA 2025 — Orientation committee activities, FILKOM UB" },
      { src: "/images/experience/intriva-2025/04.jpg", alt: "INTRIVIA 2025 — Department of Informatics Engineering orientation moment" },
    ],
  },
  {
    id: "cravier-2023",
    period: "2023",
    role: "Documentation Division",
    org: "CRAVIER 2023 Performing Arts, SMA Labschool Cibubur (Gambir Expo Kemayoran, Jakarta)",
    points: [
      "Documented stage performances and event moments at Gambir Expo Kemayoran for a performing arts festival attended by ~9,000 visitors.",
      "Organized and prepared photo coverage for post-event documentation.",
    ],
    photos: [
      { src: "/images/experience/cravier-2023/01.jpg", alt: "CRAVIER 2023 Performing Arts — Documentation Division team" },
      { src: "/images/experience/cravier-2023/02.jpg", alt: "CRAVIER 2023 Performing Arts — Tulus live performance at Gambir Expo Kemayoran", pos: "object-[50%_62%]" },
      { src: "/images/experience/cravier-2023/03.jpg", alt: "CRAVIER 2023 Performing Arts — Yura Yunita live performance at Gambir Expo Kemayoran", pos: "object-[50%_65%]" },
      { src: "/images/experience/cravier-2023/04.jpg", alt: "CRAVIER 2023 Performing Arts — Stage preparation (D-1) at Gambir Expo Kemayoran", pos: "object-[50%_72%]" },
    ],
  },
  {
    id: "osis-smp",
    period: "2018 – 2021",
    role: "Documentation Department",
    org: "OSIS Dharmasatya Gardha Virendra, SMP Labschool Cibubur",
    points: [
      "Documented student council programs and school activities.",
      "Managed and archived visual documentation for school events.",
    ],
    photos: [
      { src: "/images/experience/osis-smp/01.jpg", alt: "OSIS Dharmasatya Gardha Virendra — SMP Labschool Cibubur" },
      { src: "/images/experience/osis-smp/02.jpg", alt: "OSIS Dharmasatya Gardha Virendra — Student council activities" },
      { src: "/images/experience/osis-smp/03.jpg", alt: "OSIS Dharmasatya Gardha Virendra — School event documentation" },
    ],
  },
];
export const languages = ["Bahasa Indonesia — Native", "English — Advanced (TOEFL ITP 607, 2023)"];
