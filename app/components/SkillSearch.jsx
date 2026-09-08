"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { LuSearch, LuX, LuCheck, LuArrowRight } from "react-icons/lu";
import Stage from "./Stage";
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
    subject: `Can you ramp on ${q || "a tool"}?`,
    body: `Hi Dhavalsinh,\n\nWe use ${q || "<tool>"} here. Can you pick it up?\n\n— `,
  });

  return (
    <Stage
      id="skill-check"
      index="03"
      kicker="For recruiters"
      title="Check my skills"
      sub="Type a tool from your job description — see it matched instantly."
      narrow
    >
      <p className="ss-lead">
        Green means it&apos;s in my production history, with where I used it. No match
        means it&apos;s not on my list yet — and I&apos;ll tell you how fast I can ramp.
      </p>

      <div className="ss-counter mono">
        <span>
          <b>
            <Count to={SKILL_COUNT} />
          </b>{" "}
          tools indexed
        </span>
        <i />
        <span>
          <b>
            <Count to={CATEGORY_COUNT} />
          </b>{" "}
          categories
        </span>
        <i />
        <span>
          <b>2</b> clouds
        </span>
      </div>

      <div className="ss-box">
        <div className="ss-inputrow">
          <LuSearch className="ss-ico" size={17} aria-hidden />
          <input
            className="ss-input"
            placeholder="Kubernetes, Terraform, Python, GitOps…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            spellCheck="false"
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
                  <b>Yes — I&apos;ve used this in production.</b>{" "}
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
                  Give me <b>5 days</b> and I&apos;ll learn <b>{q}</b>, build something
                  real with it, and show you the result. If it matters for the role, let
                  me know and it goes to the top of my list.
                </p>
                <a className="btn primary" href={mail} target="_blank" rel="noreferrer">
                  Ask me to learn {q} <LuArrowRight size={16} aria-hidden />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}
