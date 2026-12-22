import { PROFILE, EXPERIENCE, PROJECTS, SKILLS, FAQ, SITE } from "./data";

const skills = [...new Set(SKILLS.flatMap((g) => g.items))];
const person = { "@id": `${SITE}/#person` };

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: PROFILE.name,
      givenName: "Pratik",
      familyName: "Jadhav",
      url: SITE,
      image: `${SITE}/opengraph-image`,
      email: `mailto:${PROFILE.email}`,
      telephone: "+91-9075148717",
      jobTitle: PROFILE.role,
      description: PROFILE.summary,
      address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: EXPERIENCE[0].org },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Pune University" },
      knowsAbout: skills,
      knowsLanguage: ["English", "Hindi", "Marathi"],
      sameAs: [PROFILE.linkedin, PROFILE.github],
    },
    ...EXPERIENCE.map((e, i) => ({
      "@type": "EmployeeRole",
      "@id": `${SITE}/#role-${i + 1}`,
      roleName: e.title,
      description: e.points.join(" "),
      startDate: e.date.split("–")[0].trim(),
      ...(/present/i.test(e.date) ? {} : { endDate: e.date.split("–")[1].trim() }),
      employee: person,
      worksFor: { "@type": "Organization", name: e.org },
    })),
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#profile`,
      url: SITE,
      name: "Pratik Jadhav — Frontend Engineer Portfolio",
      inLanguage: "en-IN",
      mainEntity: person,
    },
    {
      "@type": "ItemList",
      "@id": `${SITE}/#projects`,
      name: "Work by Pratik Jadhav",
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: `${p.desc} ${p.points.join(" ")}`,
          creator: person,
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};
