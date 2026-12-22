import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiRedux, SiTailwindcss, SiMui, SiJest,
  SiTestinglibrary, SiGraphql, SiNodedotjs, SiPython, SiDocker, SiGit, SiGithub, SiGitlab,
  SiVite, SiWebpack, SiEslint, SiSass, SiHtml5, SiStyledcomponents, SiJira, SiPostman,
  SiSwagger, SiVercel, SiSpringboot, SiFastapi, SiPostgresql,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export const TECH_ICONS = {
  "React.js": SiReact,
  "Hooks": SiReact,
  "Next.js": SiNextdotjs,
  "TypeScript": SiTypescript,
  "JavaScript (ES6+)": SiJavascript,
  "Redux": SiRedux,
  "Redux Toolkit": SiRedux,
  "Redux Thunk": SiRedux,
  "Redux Saga": SiRedux,
  "Tailwind CSS": SiTailwindcss,
  "Material UI": SiMui,
  "Styled Components": SiStyledcomponents,
  "SCSS": SiSass,
  "HTML5": SiHtml5,
  "Jest": SiJest,
  "React Testing Library": SiTestinglibrary,
  "GraphQL": SiGraphql,
  "Node.js": SiNodedotjs,
  "Python": SiPython,
  "Spring Boot": SiSpringboot,
  "FastAPI": SiFastapi,
  "SQL": SiPostgresql,
  "Docker": SiDocker,
  "Git": SiGit,
  "GitHub": SiGithub,
  "GitLab": SiGitlab,
  "Vite": SiVite,
  "Webpack": SiWebpack,
  "ESLint": SiEslint,
  "Jira": SiJira,
  "Postman": SiPostman,
  "Swagger": SiSwagger,
  "Vercel": SiVercel,
  "AWS": FaAws,
};

export function TechIcon({ name, ...props }) {
  const Cmp = TECH_ICONS[name];
  if (!Cmp) return null;
  return <Cmp aria-hidden {...props} />;
}
