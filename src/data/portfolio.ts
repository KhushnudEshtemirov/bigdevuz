import type {
  ContactLink,
  EducationEntry,
  ExperienceEntry,
  NavLink,
  ProjectEntry,
  SkillGroup,
} from "../types";

export const PROFILE = {
  firstName: "Khushnud",
  fullName: "Khushnud Eshtemirov",
  role: "Frontend Developer",
  location: "Tashkent, Uzbekistan",
  tagline: ["builds ", "the ", "web."],
  intro:
    "Frontend developer building React and Next.js products since 2021 — from banking platforms to AI speech services. I design architectures that stay understandable, extensible and maintainable, and I help new teammates grow into them.",
};

export const NAV_LINKS: NavLink[] = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
];

export const MARQUEE_WORDS = [
  "React",
  "TypeScript",
  "Next.js",
  "Redux Toolkit",
  "Sass",
];

export const PROJECTS: ProjectEntry[] = [
  {
    name: "muxlisa.uz",
    href: "https://muxlisa.uz",
    description:
      "Showcase and testing ground for AI speech-to-text and text-to-speech",
    stack: ["Next.js", "Tailwind", "RTK"],
  },
  {
    name: "vatandoshlarfondi.uz",
    href: "https://vatandoshlarfondi.uz",
    description:
      "Home for Uzbek compatriots abroad — stories, books, videos and language learning",
    stack: ["React", "Redux Toolkit", "WebSocket", "MUI"],
  },
  {
    name: "imperialautoshipping.com",
    href: "https://imperialautoshipping.com",
    description: "Car and motorcycle shipping — the full front-end, built solo",
    stack: ["React", "React Query", "Sass"],
  },
  {
    name: "safeautotrucking.com",
    href: "https://safeautotrucking.com",
    description: "Vehicle transport website, built with the team",
    stack: ["HTML", "CSS", "jQuery", "Python"],
  },
  {
    name: "mebel.uz",
    href: "https://mebel.uz",
    description: "E-commerce for furniture",
    stack: ["React", "Redux Toolkit", "Sass"],
  },
  {
    name: "online-store.uz",
    href: "https://online-store.uz",
    description: "Clothing store with sign-in and payments",
    stack: ["React", "Redux", "Firebase"],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Frontend Developer",
    company: "Asia Alliance Bank",
    yearLabel: "2024 — Now",
    period: "Oct 2024 – Present",
    city: "Tashkent",
    description:
      "Design project architecture and build on it. Onboard new team members and help them apply what they learn to real projects.",
    isCurrent: true,
  },
  {
    role: "Frontend Developer",
    company: "Single Integrator — UZINFOCOM",
    yearLabel: "2023 — 2024",
    period: "Sep 2023 – Oct 2024",
    city: "Tashkent",
    description:
      "Moved existing projects onto new technologies and re-architected one to be understandable, extensible and maintainable. Mentored new teammates.",
  },
  {
    role: "Frontend Developer",
    company: "NAPA Automotive",
    yearLabel: "2022 — 2023",
    period: "Dec 2022 – Sep 2023",
    city: "Tashkent",
    description:
      "Reviewed junior developers’ code. Built a platform for compatriots abroad and a job-matching app for employers and programmers with React, Redux Toolkit, i18next and MUI.",
  },
  {
    role: "Fullstack Developer",
    company: "CyberAREA XK",
    yearLabel: "2022",
    period: "Feb – May 2022",
    city: "Samarkand",
    description:
      "Built a website for a mining company with HTML, CSS, JavaScript, jQuery, Ajax, PHP and MySQL.",
  },
  {
    role: "Frontend Developer & Mentor",
    company: "ITEG IT Academy",
    yearLabel: "2021 — 2022",
    period: "Aug 2021 – Feb 2022",
    city: "Samarkand",
    description:
      "Taught students web development with HTML, CSS, JavaScript and jQuery.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    level: "proficient",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "Sass",
      "REST API",
    ],
  },
  {
    level: "competent",
    items: [
      "Next.js",
      "React Query",
      "Redux",
      "Styled Components",
      "i18next",
      "WebSocket",
    ],
  },
  {
    level: "familiar",
    items: ["Python", "PHP", "MySQL", "Algorithms"],
  },
];

export const EDUCATION: EducationEntry = {
  degree: "Bachelor of Computer Science",
  school: "Samarkand State University",
  years: "2017–2021",
  gpa: 86.47,
  gpaScale: 100,
};

export const CONTACT = {
  email: "khushnudeshtemirov@gmail.com",
  phone: "+998 97 577 77 28",
  phoneHref: "tel:+998975777728",
};

export const SOCIAL_LINKS: ContactLink[] = [
  { label: "Gmail", href: `mailto:${CONTACT.email}` },
  { label: "Telegram", href: "https://t.me/khushnud_eshtemirov" },
  { label: "GitHub", href: "https://github.com/KhushnudEshtemirov" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/khushnud-eshtemirov" },
];
