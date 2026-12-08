// Everything shown on the site lives in this file.
// Replace the placeholder text below with your own details.

export const site = {
  name: "Your Name",
  role: "Full-stack developer",
  location: "City, Country",
  tagline:
    "I build fast, accessible web products — from the first sketch to the deploy button.",
  about: [
    "I'm a developer who enjoys turning messy problems into simple, well-crafted software. Most of my work sits where design meets engineering: interfaces that feel effortless, backed by code that's easy to change.",
    "Lately I've been working with React, Next.js and TypeScript, and spending my spare time on side projects, open source, and learning how things work under the hood.",
  ],
  availability: "Open to new opportunities",
  email: "you@example.com",
  resumeUrl: "", // e.g. "/resume.pdf" (put the file in /public). Leave empty to hide.
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
    { label: "X / Twitter", href: "https://x.com/your-username" },
  ],
  year: 2026,
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A short description of what this project does, the problem it solves, and what you're proud of in how you built it.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/your-username/project-one",
    featured: true,
  },
  {
    title: "Project Two",
    description:
      "Another project. Mention the stack, your role, and a result if you have one — users, speed-ups, or something you learned.",
    tags: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/your-username/project-two",
    featured: true,
  },
  {
    title: "Project Three",
    description:
      "A smaller project, experiment or open-source contribution worth showing off.",
    tags: ["Python", "FastAPI"],
    codeUrl: "https://github.com/your-username/project-three",
  },
  {
    title: "Project Four",
    description:
      "A design or UI piece, a hackathon entry, or a tool you built for yourself.",
    tags: ["Figma", "CSS"],
    liveUrl: "https://example.com",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "Company Name",
    period: "2024 — Present",
    summary:
      "What you work on, the team you're on, and one or two concrete things you shipped or improved.",
  },
  {
    role: "Frontend Developer",
    company: "Previous Company",
    period: "2022 — 2024",
    summary:
      "Your responsibilities and a highlight — a feature you led, a migration, or a metric you moved.",
  },
  {
    role: "Intern / Freelance",
    company: "Somewhere Else",
    period: "2021 — 2022",
    summary: "Early experience, freelance clients, or your degree and university.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML & CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "PostgreSQL", "REST & GraphQL", "Prisma"],
  },
  {
    group: "Tools",
    items: ["Git & GitHub", "Vercel", "Docker", "Figma"],
  },
];
