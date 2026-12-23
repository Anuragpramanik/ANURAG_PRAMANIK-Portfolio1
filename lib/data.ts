export const profile = {
  name: "Anurag Pramanik",
  role: "Software Engineer",
  location: "Durgam Cheruvu, Hyderabad",
  timezone: "Asia/Kolkata",
  email: "infoanuragpramanik@gmail.com",
  phones: [
    { display: "+91 93922 12175", href: "tel:+919392212175" },
    { display: "+91 96859 12175", href: "tel:+919685912175" },
  ],
  linkedin: "https://www.linkedin.com/in/anurag-pramanik-8043b4380",
  /**
   * Paste your GitHub profile URL here.
   * No public profile could be matched to this CV, so the link stays empty
   * until you add it.
   */
  github: "",
  cv: "/CV_ANURAG-PRAMANIK.pdf",
  tenure: "2.8+years",
  summary:
    "Software engineer with 2.8 years in full-stack development, specializing in React.js, Angular, TypeScript, NestJS, Node.js, MongoDB, and MySQL. Currently expanding into AI engineering, prompt engineering for development, AI-assisted coding, LLM-powered applications, and intelligent software workflows.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "now", label: "Learning" },
  { id: "path", label: "Path" },
  { id: "contact", label: "Contact" },
] as const;

export const ticker = [
  "React.js",
  "Angular",
  "TypeScript",
  "Next.js",
  "NestJS",
  "MySQL",
  "Material UI",
  "Tailwind CSS",
  "Prompt Engineering",
  "Microsoft Azure",
  "Micro-Frontends",
];

export const strengths = [
  {
    title: "Steady leadership",
    detail: "Leadership, active listening, and honesty in how the work gets done.",
  },
  {
    title: "Fast to adapt",
    detail: "Quick learner who picks up new tools and shifts with the problem.",
  },
  {
    title: "Clear problem solving",
    detail: "Breaks work down, follows it through, and keeps the solution practical.",
  },
  {
    title: "Team communication",
    detail: "Works cleanly with engineers, QA, and design inside Agile teams.",
  },
];

export const experience = {
  company: "Radiant Digital Solutions",
  role: "Software Engineer",
  location: "Hyderabad",
  range: "Dec 2023 — Aug 2026",
  points: [
    "Developed enterprise web applications using React.js, TypeScript, and Angular.",
    "Implemented reusable UI components with a micro-frontend architecture.",
    "Integrated RESTful APIs and backend services using NestJS.",
    "Built responsive interfaces and tightened frontend performance.",
    "Collaborated with backend developers, QA engineers, and cross-functional teams.",
    "Used Git, Bitbucket, and Jira for version control and Agile delivery.",
  ],
};

export type ProjectFilter = "all" | "react" | "angular" | "ai" | "backend";

export type Project = {
  id: string;
  name: string;
  context: string;
  summary: string;
  stack: string[];
  filters: ProjectFilter[];
  highlights: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "v-repair",
    name: "V-Repair",
    context: "KAG proof of concept · Verizon",
    summary:
      "A React and TypeScript proof of concept that modernized Verizon’s legacy V-Repair / Group Trouble application with knowledge-augmented generation.",
    stack: ["React", "TypeScript", "Material UI", "KAG", "AI"],
    filters: ["react", "ai"],
    featured: true,
    highlights: [
      "Studied the legacy JSP and JavaScript implementation and its business rules before rebuilding the flow.",
      "Reached functional parity for core Group Trouble features: form fields, contact information, trouble-report data, status and configuration, validation, lookup dialogs, and submission.",
      "Implemented and checked 8 legacy validation rules, including Flash ID format, severity requirements, estimated restoration date logic, and customer-affected checks.",
      "Moved DOM and jQuery behavior into modular React components, typed state, and reusable form handling.",
      "Added MUI dialog lookups, dynamic field sync, hidden contact-preference handling, and API integration.",
      "Used KAG so existing knowledge, legacy code, business rules, and domain context could guide the modernization.",
      "Closed the POC with zero TypeScript errors and full coverage of the legacy features in scope.",
    ],
  },
  {
    id: "logo-builder",
    name: "AI Logo Builder",
    context: "Client project · NewFold",
    summary:
      "An AI-assisted logo builder that turns a brand name and business description into logo concepts people can preview and customize.",
    stack: ["Angular", "Tailwind CSS", "AI"],
    filters: ["angular", "ai"],
    highlights: [
      "Generated logo concepts from the brand name and business description.",
      "Built the generation, preview, and customization UI in Angular and Tailwind CSS.",
      "Shipped template options for color, type, layout, icons, and other design choices.",
      "Split the flow into reusable components for creation, template selection, preview, and customization.",
      "Kept the builder responsive and quick to use across screen sizes.",
    ],
  },
  {
    id: "hr-admin",
    name: "HR Admin Management",
    context: "Enterprise product",
    summary:
      "HR modules for onboarding, attendance, and roles, built as micro-frontends on NestJS and MySQL.",
    stack: ["React", "Micro-Frontend", "NestJS", "MySQL"],
    filters: ["react", "backend"],
    highlights: [
      "Developed employee onboarding, attendance, and role management.",
      "Used a micro-frontend architecture so features could ship independently.",
      "Designed REST APIs with NestJS.",
      "Modeled MySQL tables and tuned the queries behind them.",
      "Added JWT authentication and role-based access.",
      "Delivered the work in Agile sprints with Jira and Bitbucket.",
    ],
  },
  {
    id: "rcf",
    name: "RCF Performance Management",
    context: "Radiant",
    summary:
      "Performance reviews with goal setting, KPI tracking, and review cycles, deployed on Microsoft Azure.",
    stack: ["React", "Micro-Frontend", "NestJS", "MySQL", "Azure"],
    filters: ["react", "backend"],
    highlights: [
      "Built goal setting, KPI tracking, and review-cycle modules.",
      "Kept features independently deployable with micro-frontends.",
      "Deployed and managed application services on Microsoft Azure.",
      "Worked with cross-functional teams through Agile sprint cycles.",
    ],
  },
  {
    id: "lms",
    name: "Leave Management System",
    context: "Internal product",
    summary:
      "Leave requests, approvals, and balances, with role-based access for employees, managers, and HR.",
    stack: ["React", "NestJS", "MySQL"],
    filters: ["react", "backend"],
    highlights: [
      "Covered leave requests, the approval workflow, and leave-balance tracking.",
      "Built NestJS APIs for requests, approvals, and employee leave records.",
      "Designed the MySQL schema for leave types, balances, and the approval hierarchy.",
      "Set role-based access for employees, managers, and HR administrators.",
      "Connected the UI so leave status could update from the live records.",
    ],
  },
  {
    id: "social",
    name: "Social Application",
    context: "Client project · NewFold",
    summary:
      "One dashboard for connecting and managing Facebook, Instagram, X, and LinkedIn accounts.",
    stack: ["Angular", "Tailwind CSS"],
    filters: ["angular"],
    highlights: [
      "Built a single place to connect and manage several social accounts.",
      "Shipped responsive Angular and Tailwind components.",
      "Implemented account connection, account listing, and dashboard views.",
      "Integrated backend APIs that return the social account data.",
      "Tuned reusable UI for a faster, calmer dashboard.",
      "Used Cursor, GitHub Copilot, Windsurf, and Amazon Q to move the frontend work faster.",
    ],
  },
];

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "react", label: "React" },
  { id: "angular", label: "Angular" },
  { id: "ai", label: "AI" },
  { id: "backend", label: "APIs" },
];

export const skillGroups = [
  {
    id: "ai",
    label: "AI",
    items: [
      "AI engineering (learning)",
      "Prompt engineering",
      "AI-assisted development",
      "LLM fundamentals",
      "AI-powered workflows",
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python (basic)"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Angular", "Next.js", "HTML5", "CSS3"],
  },
  {
    id: "ui",
    label: "UI",
    items: ["Tailwind CSS", "Bootstrap", "Material UI"],
  },
  {
    id: "backend",
    label: "API & data",
    items: [
      "NestJS",
      "Node.js",
      "Express",
      "REST APIs",
      "MySQL",
      "MongoDB",
      "MongoDB Atlas",
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Jira",
      "VS Code",
      "Postman",
      "GitHub Desktop",
      "Sublime Text",
    ],
  },
  {
    id: "assistants",
    label: "AI tools",
    items: [
      "Claude",
      "Cursor",
      "GitHub Copilot",
      "Amazon Q",
      "Windsurf",
      "Augment Code",
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    items: ["Microsoft Azure"],
  },
];

export const learning = {
  status: "Currently pursuing",
  title: "AI Engineer",
  program: "AI Foundations & Prompt Engineering",
  track: "AI Engineer / Prompt Engineering for Development",
  provider: "BE10X",
  note: "This track is active. New modules, labs, and certificates can be added here as the course moves.",
  focus: [
    "AI fundamentals and prompt engineering techniques.",
    "Prompt-driven software development workflows.",
    "Using AI tools to improve coding productivity and problem-solving.",
  ],
  upcoming: [] as { title: string; detail: string }[],
};

export const education = [
  {
    school: "Hemchand Yadav University",
    program: "Bachelor of Science in Computer Science",
    range: "2019 — 2022",
    detail: "72% aggregate",
  },
  {
    school: "Saraswati Vihar E.M. Higher Secondary School",
    program: "Intermediate (M.P.C.)",
    range: "2017 — 2018",
    detail: "Mathematics, physics, and chemistry",
  },
  {
    school: "S.V. Higher Secondary School",
    program: "S.S.C.",
    range: "2015 — 2016",
    detail: "76.5%",
  },
];

export const training = {
  school: "Naresh IT, Hyderabad",
  program: "UI full stack with the MERN stack",
  range: "2023",
  detail: "Frontend and backend with React.",
};

export const certifications = [
  {
    name: "Microsoft Certified: Azure Network Engineer Associate",
    issuer: "Microsoft",
    detail: "Cloud networking credential, alongside Azure work on the RCF performance system.",
  },
  {
    name: "AI developer tools",
    issuer: "Claude, Cursor, GitHub Copilot, Amazon Q, AWS",
    detail:
      "Hands-on certification across Claude, Cursor, GitHub Copilot, Amazon Q Developer, and AWS AI coding.",
  },
];

export const extra = [
  "NSS volunteer, with sports and cultural participation at school and college.",
  "Self-motivated and disciplined, with a habit of learning the next tool properly.",
];
