export const CONTACT_EMAIL = "shauryasingh0302@icloud.com";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  repo: string;
};

export type Skill = {
  name: string;
  icon: string;
  invertDark?: boolean;
  customSvg?: boolean;
  isLucide?: boolean;
};

export type SkillGroup = {
  category: string;
  items: Skill[];
  isLearning?: boolean;
};

export type BlogPost = {
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
};

export const projects: Project[] = [
  {
    title: "ExecOS",
    description:
      "Autonomous AI executive assistant converting Gmail emails into prioritized tasks, reply drafts, and Google Calendar events with schema-validated LLM output, AES-256-GCM encrypted OAuth, and PostgreSQL action logs.",
    tags: ["Next.js", "TypeScript", "Vercel AI SDK", "PostgreSQL"],
    image: "/images/projects/project-placeholder-4.jpg",
    link: "https://execos.shauryasingh.dev",
    repo: "https://www.github.com/shauryasingh0302/execos",
  },
  {
    title: "Kortex",
    description:
      "Full-stack document analysis platform in Next.js and TypeScript with an integrated PDF viewer, Pinecone RAG pipeline, streamed responses, PostgreSQL history, and Stripe webhook-driven subscriptions.",
    tags: ["Next.js", "TypeScript", "Pinecone", "PostgreSQL", "Stripe"],
    image: "/images/projects/project-placeholder-2.jpg",
    link: "https://kortex.shauryasingh.dev",
    repo: "https://www.github.com/shauryasingh0302/kortex",
  },
  {
    title: "Slate",
    description:
      "Collaborative workspace with a block-based editor, nested documents, and live synchronization through Convex, Yjs CRDTs, IndexedDB offline persistence, sharing permissions, comments, and recursive archive recovery.",
    tags: ["Next.js", "TypeScript", "Convex", "Yjs"],
    image: "/images/projects/project-placeholder-3.jpg",
    link: "https://slate.shauryasingh.dev",
    repo: "https://www.github.com/shauryasingh0302/slate",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      { name: "React",             icon: "react" },
      { name: "Next.js",           icon: "nextdotjs",   invertDark: true },
      { name: "TypeScript",        icon: "typescript" },
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "Tailwind CSS",      icon: "tailwindcss" },
      { name: "HTML5",             icon: "html5" },
      { name: "CSS3",              icon: "Palette",     isLucide: true },
      { name: "Framer Motion",     icon: "framer",      invertDark: true },
      { name: "Shadcn/UI",         icon: "shadcnui",    invertDark: true },
    ],
  },
  {
    category: "Backend & AI",
    items: [
      { name: "Node.js",           icon: "nodedotjs" },
      { name: "Express.js",        icon: "express",     invertDark: true },
      { name: "Java",              icon: "openjdk" },
      { name: "SQL",               icon: "postgresql" },
      { name: "REST APIs",         icon: "Network",     isLucide: true },
      { name: "Yjs (CRDTs)",       icon: "Cpu",         isLucide: true },
      { name: "RAG",               icon: "FileSearch",  isLucide: true },
      { name: "Vercel AI SDK",     icon: "vercel",      invertDark: true },
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      { name: "PostgreSQL",        icon: "postgresql" },
      { name: "MongoDB",           icon: "mongodb" },
      { name: "Prisma ORM",        icon: "prisma",      invertDark: true },
      { name: "Drizzle ORM",       icon: "drizzle" },
      { name: "Pinecone",          icon: "pinecone",    customSvg: true },
      { name: "Convex",            icon: "Box",         isLucide: true },
      { name: "Stripe",            icon: "stripe" },
      { name: "Vercel",            icon: "vercel",      invertDark: true },
      { name: "Git",               icon: "git" },
      { name: "GitHub",            icon: "github",      invertDark: true },
      { name: "Postman",           icon: "postman" },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "Developer & Product Manager Intern — SPACENOS",
    date: "July 2026 – Nov 2026",
    readTime: "Work Experience",
    excerpt:
      "Developed features and user interfaces for a parental control application, translating product requirements into functional screens and application workflows. Contributed to feature planning and prioritization, balancing implementation tasks with product delivery goals.",
  },
  {
    title: "Smart India Hackathon 2025 — National Winner",
    date: "2025",
    readTime: "Achievement",
    excerpt:
      "Won the national finals of Smart India Hackathon 2025, India's largest national-level hackathon, competing against teams from colleges across the country. Collaborated with a team to build and present a working AI-based prototype to a panel of judges within the event's time limit.",
  },
  {
    title: "Web Developer & Video Editor — Google Developer Groups (GDG) Noida",
    date: "July 2025 – Present",
    readTime: "Volunteering",
    excerpt:
      "Develop and maintain the GDG Noida community website, implementing features, refining user interfaces, and resolving bugs to support members and event attendees. Create promotional and recap videos for community events and coordinate event logistics with organizers.",
  },
  {
    title: "Graphics & Technical Lead — GeeksforGeeks ABESEC & CodeChef ABESEC",
    date: "Sep 2025 – Oct 2026",
    readTime: "Volunteering",
    excerpt:
      "Organized technical events and hackathons, providing graphic design and technical support for student chapters.",
  },
  {
    title: "B.Tech in Computer Science Engineering — ABES Engineering College",
    date: "2023 – 2027",
    readTime: "Education",
    excerpt:
      "Final-year Computer Science Engineering student, GPA 7.57/10.0, building full-stack applications using React, Next.js, Node.js, TypeScript, and PostgreSQL, including AI and collaborative tools.",
  },
];

export type SearchItem = {
  label: string;
  sectionId?: string;
  href?: string;
  category: string;
  keywords?: string[];
};

export const defaultSections: { title: string; items: SearchItem[] }[] = [
  {
    title: "PAGES",
    items: [
      { label: "Home",     sectionId: "hero",     category: "Pages" },
      { label: "Projects", sectionId: "projects", category: "Pages" },
      { label: "Skills",   sectionId: "skills",   category: "Pages" },
      { label: "Experience", sectionId: "logs", category: "Pages" },
      { label: "Contact",  sectionId: "contact",  category: "Pages" },
    ],
  },
  {
    title: "ELSEWHERE",
    items: [
      { label: "GitHub",    href: "https://github.com/shauryasingh0302",       category: "Elsewhere" },
      { label: "LinkedIn",  href: "https://linkedin.com/in/shauryasingh0302",  category: "Elsewhere" },
      { label: "Email",     href: "mailto:shauryasingh0302@icloud.com",        category: "Elsewhere" },
    ],
  },
];

export const allSearchItems: SearchItem[] = [
  ...projects.map((p) => ({ 
    label: p.title, 
    sectionId: "projects", 
    category: "Projects",
    keywords: [...p.tags, p.description],
  })),
  ...skills.map((s)   => ({ 
    label: s.category, 
    sectionId: "skills",   
    category: "Skills",
    keywords: s.items.map(i => i.name),
  })),
  ...blogPosts.map((p) => ({ 
    label: p.title, 
    sectionId: "logs",      
    category: "Experience",
    keywords: [p.excerpt, p.readTime],
  })),
  { label: "Home",     sectionId: "hero",     category: "Pages" },
  { label: "Projects", sectionId: "projects", category: "Pages" },
  { label: "Skills",   sectionId: "skills",   category: "Pages" },
  { label: "Experience", sectionId: "logs", category: "Pages" },
  { label: "Contact",  sectionId: "contact",  category: "Pages" },
  { label: "GitHub",   href: "https://github.com/shauryasingh0302",      category: "Elsewhere" },
  { label: "LinkedIn", href: "https://linkedin.com/in/shauryasingh0302", category: "Elsewhere" },
  { label: "Email",    href: "mailto:shauryasingh0302@icloud.com",       category: "Elsewhere" },
];
