import { PROFILE, EXPERIENCE, PROJECTS, EDUCATION, LANGUAGES, SKILLS, FAQ, SITE } from "./data";

const list = (a) => a.map((x) => `- ${x}`).join("\n");

export function short() {
  return `# ${PROFILE.name} — ${PROFILE.role}

> ${PROFILE.summary}

Based in ${PROFILE.location}.

## Contact
- Email: ${PROFILE.email}
- Phone: ${PROFILE.phone}
- LinkedIn: ${PROFILE.linkedin}
- GitHub: ${PROFILE.github}
- Website: ${SITE}

## Docs
- [Full profile](${SITE}/llms-full.txt): experience, projects, skills, FAQ
- [Resume PDF](${SITE}${PROFILE.resume})
`;
}

export function full() {
  return `# ${PROFILE.name} — ${PROFILE.role}

> ${PROFILE.summary}

Plain-text copy of the portfolio at ${SITE}, taken from the owner's resume.

## Summary
- Name: ${PROFILE.name}
- Role: ${PROFILE.role} (frontend)
- Location: ${PROFILE.location}
- Experience: 4.4+ years
- Email: ${PROFILE.email}
- Phone: ${PROFILE.phone}
- LinkedIn: ${PROFILE.linkedin}
- GitHub: ${PROFILE.github}
- Resume: ${SITE}${PROFILE.resume}

## Experience
${EXPERIENCE.map(
  (e) => `### ${e.title} — ${e.org}${e.sub ? ` (${e.sub})` : ""} (${e.date})
${list(e.points)}`
).join("\n\n")}

## Projects
${PROJECTS.map(
  (p) => `### ${p.title} (${p.sub})
${p.desc}
${list(p.points)}`
).join("\n\n")}

## Skills
${SKILLS.map((g) => `- ${g.label}: ${g.items.join(", ")}`).join("\n")}

## Education
${list(EDUCATION)}

## Languages
${LANGUAGES.join(", ")}

## FAQ
${FAQ.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}
`;
}
