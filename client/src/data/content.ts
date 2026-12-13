export const site = {
  name: "Shueb Abdirizak",
  title: "Software Developer / Frontend Developer",
  shortTitle: "Software Developer",
  email: "shuebabdirizakmohamed@gmail.com",
  github: "https://github.com/ashrafAbdi",
  githubLabel: "github.com/ashrafAbdi",
} as const

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Data",
    skills: ["Node.js", "Express", "Python", "Java", "SQL", "APIs"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "Linux", "Figma", "UI/UX"],
  },
  {
    title: "AI & Automation",
    skills: ["AI applications", "Automation", "Intelligent agents"],
  },
] as const

export const experience = [
  {
    company: "Luul Solution",
    role: "Software Developer Intern",
    period: "November 2026 — Present",
    duration: "Six-month internship",
    status: "ongoing" as const,
    description:
      "Internship focused on software development practice. Role begins November 2026 and runs for six months.",
  },
] as const

export const education = [
  {
    title: "Diploma in Computer Science",
    org: null,
    detail: null,
  },
  {
    title: "ALX Software Engineering Bootcamp",
    org: "ALX",
    detail: null,
  },
  {
    title: "Fast Track Technology Academy",
    org: "Fast Track Technology Academy",
    detail: "Completed October 2025",
  },
] as const

export const about = {
  lead: "Software developer focused on clean frontend interfaces and practical full-stack delivery.",
  body: [
    "I build with React, TypeScript, and Tailwind CSS, and I work across the stack with Node.js, Express, SQL, Python, and Java when the problem needs it.",
    "I care about clear UI, reliable APIs, and workflows that stay maintainable — including AI-assisted applications, automation, and intelligent agents.",
  ],
} as const
