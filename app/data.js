export const EMAIL = "jadhavpc1999@gmail.com";

// Compose links that work whichever mail service the reader uses
export function gmail({ subject = "", body = "" } = {}) {
  const p = new URLSearchParams({ view: "cm", fs: "1", to: EMAIL });
  if (subject) p.set("su", subject);
  if (body) p.set("body", body);
  return `https://mail.google.com/mail/?${p.toString()}`;
}
export function outlook({ subject = "", body = "" } = {}) {
  const p = new URLSearchParams({ to: EMAIL });
  if (subject) p.set("subject", subject);
  if (body) p.set("body", body);
  return `https://outlook.office.com/mail/deeplink/compose?${p.toString()}`;
}
export function mailto({ subject = "", body = "" } = {}) {
  const p = new URLSearchParams();
  if (subject) p.set("subject", subject);
  if (body) p.set("body", body);
  const q = p.toString();
  return `mailto:${EMAIL}${q ? `?${q}` : ""}`;
}

export const PROFILE = {
  name: "Pratik Jadhav",
  role: "Software Engineer II",
  tagline: "React.js · Next.js · TypeScript · JavaScript",
  location: "Pune, India",
  email: "jadhavpc1999@gmail.com",
  phone: "+91 9075148717",
  linkedin: "https://www.linkedin.com/in/pratik-jadhav-65a322230/",
  github: "https://github.com/pratikjadhav123",
  resume: "/Pratik_Jadhav_SWE_II_Resume.pdf",
  summary:
    "Frontend engineer with 4.4+ years of experience across sports betting, casino gaming, social, e-commerce and e-learning products. Specializes in component architecture, state management, performance and access control. Familiar with Python, Java Spring Boot, Node.js, SQL and GraphQL.",
};

export const STATS = [
  { value: 4, suffix: "+", label: "Years in frontend" },
  { value: 85, suffix: "%", label: "Test coverage maintained" },
  { value: 40, suffix: "+", label: "Reusable components built" },
  { value: 30, suffix: "%", label: "Faster page load" },
];

export const SERVICES = [
  { title: "Component Architecture", desc: "Reusable, accessible UI built with React, Tailwind CSS and Material UI.", tags: ["React.js", "Tailwind CSS", "Material UI", "WCAG"], n: "40+ components" },
  { title: "State & Data", desc: "Predictable state with Redux Toolkit and Context API, wired to REST and GraphQL services.", tags: ["Redux Toolkit", "Context API", "REST", "GraphQL"], n: "2 API sets integrated" },
  { title: "Performance & SEO", desc: "Server-side rendering, lazy loading, code splitting and memoization.", tags: ["Next.js", "SSR", "Suspense", "Code splitting"], n: "-30% page load" },
  { title: "Access & Release Control", desc: "Role-based navigation and feature flags across environments.", tags: ["RBAC", "Feature flags", "Jest", "CI checks"], n: "3 environments" },
];

export const SKILLS = [
  { label: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { label: "UI", items: ["Tailwind CSS", "Material UI", "Styled Components", "SCSS", "Responsive Design", "Accessibility (WCAG)"] },
  { label: "React", items: ["Hooks", "Component Architecture", "React.memo", "useMemo", "useCallback", "Suspense"] },
  { label: "State", items: ["Redux", "Redux Toolkit", "Context API", "Redux Thunk", "Redux Saga"] },
  { label: "Performance", items: ["Server-Side Rendering", "Lazy Loading", "Code Splitting", "Rendering Optimization", "SEO"] },
  { label: "Backend", items: ["Python", "Java", "Spring Boot", "Node.js", "SQL", "FastAPI"] },
  { label: "APIs", items: ["REST APIs", "GraphQL", "JSON", "Axios", "Postman", "Swagger"] },
  { label: "Testing", items: ["Jest", "React Testing Library", "Unit Testing", "Component Testing"] },
  { label: "Tools", items: ["AWS", "Docker", "Vercel", "Git", "GitHub", "GitLab", "Jira", "Vite", "Webpack", "ESLint", "CI/CD"] },
  { label: "Other", items: ["Feature Flags", "Permission-Based Access Control", "AI/ML Fundamentals", "Generative AI Concepts"] },
];

// major tech, shown with logos right after the intro
export const TECH_MAJOR = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "Redux Toolkit",
  "Tailwind CSS",
  "Material UI",
  "Jest",
  "React Testing Library",
  "GraphQL",
  "Node.js",
  "Python",
  "Docker",
  "Git",
  "Vite",
  "Webpack",
  "ESLint",
];

export const MARQUEE = [
  "React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Context API",
  "Tailwind CSS", "Material UI", "SSR", "Suspense", "Jest", "React Testing Library",
  "GraphQL", "REST APIs", "Accessibility", "Feature Flags", "Vite", "Webpack",
];

export const EXPERIENCE = [
  {
    title: "Software Engineer II – Frontend Engineering",
    org: "Trivelta",
    sub: "Product: Rebet – Sports Betting, Casino and Social Platform",
    date: "August 2026 – Present",
    points: [
      "Build 5 Casino PAM configuration modules: Game Catalog, Display Games, Providers, Tags and Collections.",
      "Deliver 6 social features: search history, chat profile panel, notifications, follow requests, comments and post reporting.",
      "Maintain 85% test coverage with Jest and React Testing Library, backed by ESLint and CI checks.",
      "Control feature releases across 3 environments (development, staging, production) using TCM flags.",
      "Develop Special Collections workflows supporting 2 media types (image and video), with previews and form validation.",
      "Secure 2 permission areas (Catalog and Display) through role-based navigation and access control.",
      "Integrate 2 API sets (game and collection) with error handling, advanced filtering and bulk operations.",
      "Collaborate with 3 teams (product, backend, QA) through Jira, pull requests and code reviews.",
    ],
    stack: ["React.js", "Jest", "React Testing Library", "ESLint", "CI/CD", "Feature Flags", "Role-Based Access", "REST APIs", "Jira"],
  },
  {
    title: "Junior Software Engineer / Software Engineer I",
    org: "Prometteur Solutions Pvt. Ltd.",
    date: "February 2024 – August 2026",
    points: [
      "Cut page load time by 30% through lazy loading, code splitting, Suspense and memoization.",
      "Built 40+ reusable components with Tailwind CSS and Material UI.",
      "Developed 2 platform types (e-commerce and service) in Next.js, using server-side rendering to improve SEO.",
      "Managed application state with Redux Toolkit and Context API, connecting REST services for authentication and data.",
      "Resolved production issues with 3 roles (developers, designers, testers), from troubleshooting through delivery.",
    ],
    stack: ["Next.js", "React.js", "Tailwind CSS", "Material UI", "Redux Toolkit", "Context API", "Suspense", "SSR", "REST APIs"],
  },
  {
    title: "Software Engineer",
    org: "VectorOneNine Pvt. Ltd.",
    date: "August 2022 – January 2024",
    points: [
      "Designed 20+ UI components and responsive layouts for consistent user experience.",
      "Engineered 3 core modules (authentication, courses, payments) for e-learning single-page applications.",
      "Linked React front ends to .NET services through Swagger-documented endpoints and supported AWS deployments.",
    ],
    stack: ["React.js", "Responsive Design", "Swagger", "REST APIs", "AWS"],
  },
];

// Built only from the resume's own bullets
export const PROJECTS = [
  {
    title: "Casino PAM Configuration",
    sub: "Trivelta · Rebet",
    desc: "Five admin modules for configuring the casino catalog on a sports betting, casino and social platform.",
    points: [
      "Game Catalog, Display Games, Providers, Tags and Collections modules.",
      "Special Collections workflows for image and video, with previews and form validation.",
      "Role-based navigation securing the Catalog and Display permission areas.",
      "Game and collection API integration with advanced filtering and bulk operations.",
    ],
    tags: ["React.js", "RBAC", "Feature Flags", "Jest"],
  },
  {
    title: "Rebet Social Features",
    sub: "Trivelta · Rebet",
    desc: "Six social features shipped for the Rebet community experience.",
    points: [
      "Search history, chat profile panel and notifications.",
      "Follow requests, comments and post reporting.",
      "85% test coverage with Jest and React Testing Library.",
      "Releases controlled across development, staging and production with TCM flags.",
    ],
    tags: ["React.js", "Jest", "React Testing Library", "ESLint"],
  },
  {
    title: "E-commerce and Service Platforms",
    sub: "Prometteur Solutions",
    desc: "Two Next.js platforms built for speed and search visibility.",
    points: [
      "Server-side rendering for SEO.",
      "Page load time cut by 30% with lazy loading, code splitting, Suspense and memoization.",
      "40+ reusable components with Tailwind CSS and Material UI.",
      "Redux Toolkit and Context API state with REST authentication and data services.",
    ],
    tags: ["Next.js", "SSR", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    title: "E-learning Platform",
    sub: "VectorOneNine",
    desc: "Single-page applications for online learning, built on React.",
    points: [
      "Authentication, courses and payments modules.",
      "20+ UI components and responsive layouts.",
      "Integration with .NET services through Swagger-documented endpoints.",
    ],
    tags: ["React.js", "Swagger", "AWS", "Responsive Design"],
  },
];

export const EDUCATION = ["Bachelor of Engineering (B.E.), Pune University, 2021 — CGPA 9.10/10"];
export const LANGUAGES = ["English", "Hindi", "Marathi"];

// ---- HR skill check: flat searchable index ----------------------------------
// synonyms so a recruiter's phrasing still resolves
const ALIASES = {
  react: "React.js",
  reactjs: "React.js",
  "react.js": "React.js",
  next: "Next.js",
  nextjs: "Next.js",
  "next.js": "Next.js",
  ts: "TypeScript",
  typescript: "TypeScript",
  js: "JavaScript (ES6+)",
  javascript: "JavaScript (ES6+)",
  es6: "JavaScript (ES6+)",
  redux: "Redux",
  rtk: "Redux Toolkit",
  tailwind: "Tailwind CSS",
  mui: "Material UI",
  "material ui": "Material UI",
  scss: "SCSS",
  sass: "SCSS",
  a11y: "Accessibility (WCAG)",
  accessibility: "Accessibility (WCAG)",
  wcag: "Accessibility (WCAG)",
  ssr: "Server-Side Rendering",
  seo: "SEO",
  rtl: "React Testing Library",
  "testing library": "React Testing Library",
  jest: "Jest",
  testing: "Jest",
  graphql: "GraphQL",
  rest: "REST APIs",
  api: "REST APIs",
  node: "Node.js",
  nodejs: "Node.js",
  python: "Python",
  java: "Java",
  spring: "Spring Boot",
  "spring boot": "Spring Boot",
  fastapi: "FastAPI",
  sql: "SQL",
  aws: "AWS",
  docker: "Docker",
  git: "Git",
  ci: "CI/CD",
  cicd: "CI/CD",
  "ci/cd": "CI/CD",
  rbac: "Permission-Based Access Control",
  permissions: "Permission-Based Access Control",
  "feature flags": "Feature Flags",
  swagger: "Swagger",
  postman: "Postman",
  vite: "Vite",
  webpack: "Webpack",
  eslint: "ESLint",
  jira: "Jira",
};

function buildIndex() {
  const map = new Map();
  const add = (name, where) => {
    const key = name.toLowerCase();
    if (!map.has(key)) map.set(key, { name, where: new Set() });
    if (where) map.get(key).where.add(where);
  };

  SKILLS.forEach((g) => g.items.forEach((i) => add(i, `${g.label} toolchain`)));
  EXPERIENCE.forEach((e) =>
    e.stack.forEach((s) => add(s, e.org))
  );
  PROJECTS.forEach((p) => p.tags.forEach((t) => add(t, p.title.split("—")[0].trim())));
  ["Component architecture", "Code reviews", "Production issue resolution", "Cross-team collaboration"].forEach(
    (x) => add(x, "Day-to-day work")
  );

  return Array.from(map.values()).map((v) => ({ name: v.name, where: Array.from(v.where) }));
}

export const SKILL_INDEX = buildIndex();
export const SKILL_ALIASES = ALIASES;
export const SKILL_COUNT = SKILL_INDEX.length;
export const CATEGORY_COUNT = SKILLS.length;
export const QUICK_QUERIES = ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Jest", "GraphQL", "Python"];

export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Q&A shown on the page, exposed as FAQPage schema and in llms.txt
export const FAQ = [
  {
    q: "Who is Pratik Jadhav?",
    a: `Pratik Jadhav is a Software Engineer II (frontend) based in Pune, India with 4.4+ years of experience across sports betting, casino gaming, social, e-commerce and e-learning products. He specializes in React.js, Next.js and TypeScript.`,
  },
  {
    q: "Where has he worked?",
    a: `Software Engineer II at Trivelta (product: Rebet) from August 2026 to present; Junior Software Engineer / Software Engineer I at Prometteur Solutions Pvt. Ltd. from February 2024 to August 2026; Software Engineer at VectorOneNine Pvt. Ltd. from August 2022 to January 2024.`,
  },
  {
    q: "Which technologies does he use?",
    a: `React.js, Next.js, TypeScript and JavaScript (ES6+), with Redux Toolkit and Context API for state, Tailwind CSS and Material UI for styling, and Jest with React Testing Library for tests. He is also familiar with Python, Java Spring Boot, Node.js, SQL and GraphQL.`,
  },
  {
    q: "What has he delivered?",
    a: `At Trivelta he built 5 Casino PAM configuration modules and 6 social features while keeping 85% test coverage. At Prometteur he cut page load time by 30% and built 40+ reusable components. At VectorOneNine he built authentication, courses and payments modules for e-learning applications.`,
  },
  {
    q: "What is his education?",
    a: `Bachelor of Engineering (B.E.) from Pune University, 2021, CGPA 9.10/10.`,
  },
  {
    q: "How can I contact Pratik Jadhav?",
    a: `Email ${EMAIL}, phone ${"+91 9075148717"}, LinkedIn linkedin.com/in/pratik-jadhav-65a322230, GitHub github.com/pratikjadhav123.`,
  },
];
