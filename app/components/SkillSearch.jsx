"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { LuSearch, LuX, LuCheck, LuArrowRight } from "react-icons/lu";
import Stage from "./Section";
import { TechIcon } from "./techIcons";
import {
  gmail,
  SKILL_INDEX,
  SKILL_ALIASES,
  SKILL_COUNT,
  CATEGORY_COUNT,
  QUICK_QUERIES,
} from "../data";

function Count({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1200;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

function search(raw) {
  const q = raw.trim().toLowerCase();
  if (q.length < 2) return { q: "", hits: [] };
  const needle = (SKILL_ALIASES[q] || q).toLowerCase();
  const hits = SKILL_INDEX.filter((s) => {
    const n = s.name.toLowerCase();
    return n.includes(needle) || needle.includes(n) || n.includes(q);
  });
  hits.sort((a, b) => a.name.length - b.name.length);
  return { q: raw.trim(), hits: hits.slice(0, 8) };
}

export default function SkillSearch() {
  const [value, setValue] = useState("");
  const { q, hits } = useMemo(() => search(value), [value]);
  const miss = q.length >= 2 && hits.length === 0;

  const mail = gmail({
    subject: `Question about ${q || "a tool"}`,
    body: `Hi Pratik,\n\nWe use ${q || "<tool>"} here. Could we talk about it?\n\n— `,
  });

  return (
    <Stage
      id="skill-check"
      index="06"
      kicker="For recruiters"
      title="Check my skills"
      sub="Type a tool from your job description — see it matched instantly."
      narrow
    >
      <p className="ss-lead">
        A match means it&apos;s on my resume, with where it appears. No match means it
        isn&apos;t listed — ask me and I&apos;ll answer honestly.
      </p>

      <div className="ss-counter mono">
        <span>
          <span className="cnum"><Count to={SKILL_COUNT} /></span>{" "}
          tools indexed
        </span>
        <i />
        <span>
          <span className="cnum"><Count to={CATEGORY_COUNT} /></span>{" "}
          categories
        </span>
        <i />
        <span>
          <span className="cnum">4.4+</span> years
        </span>
      </div>

      <div className="ss-box">
        <div className="ss-inputrow">
          <LuSearch className="ss-ico" size={17} aria-hidden />
          <input
            className="ss-input"
            placeholder="React, TypeScript, Redux, Jest…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            spellCheck="false"
            suppressHydrationWarning
            aria-label="Search skills"
          />
          {value && (
            <button className="ss-clear" onClick={() => setValue("")} aria-label="Clear search">
              <LuX size={14} aria-hidden />
            </button>
          )}
        </div>

        <div className="ss-quick">
          {QUICK_QUERIES.map((t) => (
            <button key={t} className="chip" onClick={() => setValue(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="ss-result">
          <AnimatePresence mode="wait">
            {q.length < 2 && (
              <motion.div
                key="idle"
                className="ss-idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Start typing to search my skills…
              </motion.div>
            )}

            {hits.length > 0 && (
              <motion.div
                key={"hit-" + q}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="ss-status ok">
                  <LuCheck size={15} aria-hidden />
                  <b>Yes — it&apos;s on my resume.</b>{" "}
                  {hits.length} match{hits.length > 1 ? "es" : ""}.
                </div>
                <ul className="ss-hits">
                  {hits.map((h) => (
                    <li key={h.name}>
                      <span className="ss-hit-name">
                        <TechIcon
                          name={h.name}
                          size={14}
                          style={{ marginRight: 7, verticalAlign: "-2px" }}
                        />
                        {h.name}
                      </span>
                      <span className="ss-where">
                        {h.where.slice(0, 3).map((w) => (
                          <em key={w}>{w}</em>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {miss && (
              <motion.div
                key={"miss-" + q}
                className="ss-miss"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="ss-status warn">
                  <b>Not on my list yet — “{q}”.</b>
                </div>
                <p>
                  I haven&apos;t listed <b>{q}</b> on my resume. If it matters for the role,
                  send me a note and we can talk about it.
                </p>
                <a className="btn primary" href={mail} target="_blank" rel="noreferrer">
                  Ask me about {q} <LuArrowRight size={16} aria-hidden />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}
