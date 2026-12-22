"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { LuArrowUpRight, LuAward, LuMapPin } from "react-icons/lu";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import Section from "./Section";
import MailMenu from "./MailMenu";
import { TechIcon } from "./techIcons";
import { FAQ, PROFILE, STATS, SERVICES, TECH_MAJOR, EXPERIENCE, PROJECTS, EDUCATION, LANGUAGES, MARQUEE } from "../data";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay: (i % 4) * 0.07 },
});

function Count({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / 1200, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix && <sup>{suffix}</sup>}
    </span>
  );
}

export function Stats() {
  return (
    <div className="wrap">
      <div className="stats">
        {STATS.map((s, i) => (
          <motion.div key={s.label} className="stat" {...fade(i)}>
            <span className="num">
              <Count to={s.value} suffix={s.suffix} />
            </span>
            <span>{s.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <Section id="services" index="01" kicker="What I do" title="Interfaces that stay fast." sub="Four areas where I deliver, end to end.">
      <div className="cards">
        {SERVICES.map((s, i) => (
          <motion.article key={s.title} className="card" {...fade(i)}>
            <span className="card-n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="tags">
              {s.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <em>{s.n}</em>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" index="02" kicker="Introduce" title="Hello, I'm Pratik.">
      <div className="about about-block">
        <motion.p className="about-quote" {...fade()}>
          Good interfaces are fast, accessible and easy to change.
        </motion.p>
        <motion.div {...fade(1)}>
          <p>{PROFILE.summary}</p>
          <p className="loc">
            <LuMapPin size={15} aria-hidden /> {PROFILE.location}
          </p>
          <div className="about-links">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedinIn aria-hidden /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              <FaGithub aria-hidden /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

export function Tech() {
  const label = { "JavaScript (ES6+)": "JavaScript", "Redux Toolkit": "Redux Toolkit" };
  return (
    <Section id="tech" index="03" kicker="Stack" title="Tools I use daily." sub="The core toolchain behind four years of frontend work.">
      <div className="tech-grid">
        {TECH_MAJOR.map((t, i) => (
          <motion.div key={t} className="tech-item" {...fade(i)}>
            <TechIcon name={t} />
            <span>{label[t] || t}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" index="04" kicker="Selected work" title="Things I've built." sub="Products and modules from my recent roles.">
      <div className="works">
        {PROJECTS.map((p, i) => (
          <motion.article key={p.title} className="work" {...fade(i)}>
            <div className="work-top">
              <span className="work-n">{String(i + 1).padStart(2, "0")}</span>
              <LuArrowUpRight size={22} aria-hidden />
            </div>
            <h3>{p.title}</h3>
            <span className="work-sub">{p.sub}</span>
            <p>{p.desc}</p>
            <ul>
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="05" kicker="Experience" title="Where I've worked.">
      <div className="timeline">
        {EXPERIENCE.map((e, i) => (
          <motion.div key={e.title} className="tl" {...fade(i)}>
            <div className="tl-head">
              <div>
                <h3>{e.title}</h3>
                <span>{e.org}</span>
                {e.sub && <small>{e.sub}</small>}
              </div>
              <em>{e.date}</em>
            </div>
            <ul>
              {e.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="tags">
              {e.stack.slice(0, 14).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div className="certs" {...fade()}>
        {EDUCATION.map((c) => (
          <div key={c}>
            <LuAward size={18} aria-hidden /> {c}
          </div>
        ))}
        <div>Languages: {LANGUAGES.join(", ")}</div>
      </motion.div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq" index="07" kicker="FAQ" title="Hiring questions, answered.">
      <div className="faq">
        {FAQ.map((f, i) => (
          <motion.details key={f.q} className="faq-item" {...fade(i)}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </motion.details>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="sec contact">
      <div className="wrap">
        <motion.div {...fade()}>
          <span className="kicker">
            <i>08</i> Contact
          </span>
          <h2 className="big">
            Let&apos;s build something <span className="o">solid.</span>
          </h2>
          <div className="hero-cta">
            <MailMenu label="Email me" icon={false} subject="Hello Pratik" />
            <a className="btn ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn ghost" href={PROFILE.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
          <p className="contact-meta">
            {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
