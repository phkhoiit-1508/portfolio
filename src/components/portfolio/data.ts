export const EMAIL = "phkhoiit@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/phkhoi/";
export const GITHUB = "https://github.com/phkhoiit-1508";
export const GITHUB_USERNAME = "phkhoiit-1508";
export const RESUME_URL = "/PhamHungKhoi_SoftwareDeveloper.pdf";

export const navLinks = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const paletteLinks = [
  { id: "hero", label: "Home", subtitle: "Hero & overview", href: "#hero" },
  { id: "about", label: "About", subtitle: "Bio, globe & stats", href: "#about" },
  { id: "experience", label: "Experience", subtitle: "HCMUS journey & awards", href: "#experience" },
  { id: "projects", label: "Projects", subtitle: "Featured builds & case studies", href: "#projects" },
  { id: "skills", label: "Skills", subtitle: "Tech stack & tools", href: "#skills" },
  { id: "certifications", label: "Certifications", subtitle: "Awards & certificates", href: "#certifications" },
  { id: "github", label: "GitHub", subtitle: "Code & contribution graph", href: "#github" },
  { id: "contact", label: "Contact", subtitle: "Get in touch", href: "#contact" },
] as const;

export const marqueeA = [
  "Front-End Developer",
  "React & TypeScript",
  "Accessible Interfaces",
  "Full-Stack Developer",
  "Performance Optimizer",
  "More than an engineer",
];

export const marqueeB = [
  "Problem Solver",
  "Creative Developer",
  "UI/UX Enthusiast",
  "Product Builder",
  "Fast Learner",
  "AI-Assisted Developer",
];

export const currentlyFocus = [
  { label: "Building", value: "StudyFlow AI", color: "#d4547e" },
  { label: "Learning", value: "AI Engineer & Software Engineer", color: "#3b82f6" },
  { label: "Seeking", value: "Front-End / Full-Stack Internship", color: "#10b981" },
] as const;

export const stats: ReadonlyArray<{
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  color: string;
  icon: "folder" | "calendar" | "globe" | "zap";
}> = [
  { value: 3, suffix: "+", label: "Projects", color: "#d4547e", icon: "folder" },
  { value: 1, prefix: "#", label: "Fessior DevCamp 2026", color: "#3b82f6", icon: "calendar" },
  { value: 10, suffix: "+", label: "APIs Integrated", color: "#10b981", icon: "globe" },
  { value: 25, prefix: "-", suffix: "%", label: "Faster Initial Load", color: "#f59e0b", icon: "zap" },
];

export const experience: ReadonlyArray<{
  date: string;
  title: string;
  company: string;
  desc: string;
  tags: readonly string[];
  color: string;
  icon: "book" | "award" | "trophy";
  hoverImage?: { src: string; alt: string; caption: string };
}> = [
  {
    date: "Sep 2025 – Present",
    title: "B.S. in Information Technology",
    company: "University of Science – VNUHCM (HCMUS)",
    desc: "Second-year Information Technology student (GPA 8.35/10). Focusing on data structures, algorithms, software engineering, and modern front-end development while building accessible and AI-powered web applications.",
    tags: ["C++", "Python", "React", "TypeScript", "Software Engineering"],
    color: "#d4547e",
    icon: "book",
  },
  {
    date: "2025 – 2026",
    title: "Class Officer — Certificate of Merit",
    company: "VNUHCM – University of Science",
    desc: "Awarded a Certificate of Merit for outstanding performance as a Class Officer during the 2025–2026 academic year—coordinating class communications, supporting peers, and bridging students with faculty.",
    tags: ["Leadership", "Team Coordination", "Communication"],
    color: "#3b82f6",
    icon: "award",
    hoverImage: {
      src: "/certificates/class-officer.jpg",
      alt: "Certificate of Merit for Class Officer 2025–2026 at HCMUS",
      caption: "Certificate of Merit · Class Officer 2025–2026",
    },
  },
  {
    date: "Jul 2026",
    title: "1st Prize — Fessior DevCamp 2026 Prometheus",
    company: "Enable Code · Front-End Developer (Team of 5)",
    desc: "Built an accessible Python learning platform for users with upper-limb disabilities (20+ beta testers). Implemented Face Login / Registration, integrated 10+ REST endpoints with Axios, and cut initial load time by 25%.",
    tags: ["React", "TypeScript", "Vite", "Axios", "Accessibility"],
    color: "#10b981",
    icon: "trophy",
    hoverImage: {
      src: "/certificates/devcamp-2026.jpg",
      alt: "Enable Code team winning 1st Prize at Fessior DevCamp 2026",
      caption: "1st Prize · Fessior DevCamp 2026",
    },
  },
];

export const projects = [
  {
    slug: "enablecode",
    href: "https://enablecode.ai.studio",
    githubUrl: null as string | null,
    name: "Enable Code",
    category: "Web App",
    quarter: "2026",
    logo: "/logos/enablecode.png",
    mockupKind: "enablecode" as const,
    desc: "An accessible Python learning platform for users with upper-limb disabilities, with face login so users can sign in without typing. 1st prize at Fessior DevCamp 2026.",
    problem:
      "Learners with upper-limb disabilities face major friction typing credentials and writing syntax-heavy code on traditional platforms.",
    highlights: [
      "Built Face Login / Registration and password-reset UI so learners can authenticate hands-free.",
      "Integrated 10+ REST endpoints via Axios with protected routes and lazy loading (-25% initial load).",
      "Refactored shared request/form patterns to cut frontend boilerplate by 65% across 20+ beta testers.",
    ],
    techStack: ["React", "TypeScript", "Vite", "Axios", "React Router"],
    gallery: [
      { label: "HomePage", src: "/mockups/enablecode/homepage.png" },
      { label: "CodeSpace", src: "/mockups/enablecode/codespace.png" },
    ],
    tags: ["Front-end Developer"],
    color: "#14b8a6",
    accent: "#134e4a",
  },
  {
    slug: "studyflow-ai",
    href: "https://studyflow-ai-amber-two.vercel.app/",
    githubUrl: "https://github.com/chp0703/StudyFlow-AI",
    name: "StudyFlow AI",
    category: "Web App",
    quarter: "Nov 2026",
    logo: "/logos/studyflow.ico",
    mockupKind: "studyflow" as const,
    desc: "A Vietnamese AI virtual assistant with planner, calendar and study pages, a Supabase login and a typed API client connected to a FastAPI backend.",
    problem:
      "University students juggle fragmented calendars, task lists, and study materials without a unified Vietnamese-first AI assistant.",
    highlights: [
      "Designed wireframes for 5 screens in Figma Make and built the React 19 + TypeScript UI for Home, Planner, and Study.",
      "Refactored a monolithic 2,000-line App.tsx into modular pages and reusable components with GSAP animations.",
      "Implemented Supabase authentication and a typed FastAPI client with retry logic and idempotency keys.",
    ],
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "GSAP", "Supabase", "FastAPI"],
    gallery: [
      { label: "Homepage", src: "/mockups/studyflow/homepage.png" },
      { label: "Planner", src: "/mockups/studyflow/planner.png" },
      { label: "Study", src: "/mockups/studyflow/study.png" },
    ],
    tags: ["Full-stack Developer", "UI/UX Designer"],
    color: "#d4547e",
    accent: "#881337",
  },
];

export const achievements: ReadonlyArray<{
  title: string;
  org: string;
  desc: string;
  color: string;
  icon: "trophy" | "medal" | "bulb" | "rocket";
  href?: string;
}> = [
  {
    title: "1st Prize — Fessior DevCamp 2026 Prometheus",
    org: "Fessior Community & Google Developer Group · Jul 2026",
    desc: "Won first prize with Enable Code, an accessible Python learning platform for users with upper-limb disabilities.",
    color: "#f59e0b",
    icon: "trophy",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7486811881773379584/",
  },
  {
    title: "IELTS Academic — Overall 6.0",
    org: "Jan 2025",
    desc: "Academic IELTS overall band score of 6.0.",
    color: "#3b82f6",
    icon: "medal",
  },
  {
    title: "Google AI Fundamentals",
    org: "Coursera · May 2026",
    desc: "Completed the Google AI Fundamentals course on Coursera.",
    color: "#10b981",
    icon: "bulb",
  },
  {
    title: "AI for App Building",
    org: "Coursera · May 2026",
    desc: "Completed the AI for App Building course on Coursera.",
    color: "#8b5cf6",
    icon: "rocket",
  },
];

export const skillList = [
  { name: "TypeScript", color: "#3178C6" },
  { name: "HTML", color: "#E34F26" },
  { name: "CSS", color: "#1572B6" },
  { name: "C++", color: "#00599C" },
  { name: "Python", color: "#3776AB" },
  { name: "React", color: "#61DAFB" },
  { name: "React Router", color: "#CA4245" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Axios", color: "#5A29E4" },
  { name: "GSAP", color: "#88CE02" },
  { name: "Vite", color: "#646CFF" },
  { name: "Figma", color: "#F24E1E" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "Git / GitHub", color: "#8B949E" },
  { name: "GitHub Actions", color: "#2088FF" },
  { name: "Linux", color: "#FCC624" },
  { name: "Cloudflare", color: "#F38020" },
  { name: "Claude Code", color: "#D97757" },
] as const;
