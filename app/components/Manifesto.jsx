"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const STEPS = [
  { node: "Source", line: "I build cloud platforms that teams rely on every day." },
  { node: "Build", line: "Five years across AWS and Azure — all in production." },
  { node: "Test", line: "Everything as code: Terraform, GitOps, repeatable by design." },
  { node: "Release", line: "Faster releases, zero downtime, a quieter on-call rota." },
  { node: "Deploy", line: "That's the summary — the detail is right below." },
];

function Step({ step, index, count, progress }) {
  const seg = 1 / count;
  const start = index * seg;
  const inEnd = start + seg * 0.28;
  const outStart = start + seg * 0.72;
  const end = start + seg;
  const last = index === count - 1;

  const opacity = useTransform(
    progress,
    [start, inEnd, outStart, end],
    last ? [0, 1, 1, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(progress, [start, inEnd, outStart, end], [34, 0, 0, -34]);
  const filter = useTransform(
    progress,
    [start, inEnd, outStart, end],
    ["blur(7px)", "blur(0px)", "blur(0px)", "blur(7px)"]
  );

  return (
    <motion.div className="pl-log" style={{ opacity, y, filter }}>
      <span className="pl-step mono">{step.node}</span>
      <span className="pl-say">{step.line}</span>
    </motion.div>
  );
}

/* ---- mobile / reduced-motion: plain static card, no scroll-jacking ---- */
function StaticPipeline() {
  return (
    <section className="mf-static" id="pipeline" aria-label="Summary">
      <div className="pl-card">
        <div className="pl-head">
          <span className="pl-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pl-run mono">delivery pipeline</span>
        </div>
        <div className="pl-graph">
          <div className="pl-wire">
            <div className="pl-wire-fill" style={{ width: "100%" }} />
          </div>
          <div className="pl-nodes">
            {STEPS.map((s) => (
              <div key={s.node} className="pl-node done">
                <span className="pl-dot" />
                <span className="pl-name mono">{s.node}</span>
              </div>
            ))}
          </div>
        </div>
        <ul className="pl-list">
          {STEPS.map((s) => (
            <li key={s.node}>
              <span className="pl-step mono">{s.node}</span>
              <span>{s.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ScrollPipeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const count = STEPS.length;
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(count - 1, Math.floor(v * count)));
  });

  const goToStep = (i) => {
    const el = ref.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const frac = (i + 0.5) / count;
    window.scrollTo({ top: el.offsetTop + range * frac, behavior: "smooth" });
  };

  const wireFill = useTransform(scrollYProgress, [0.04, 0.96], ["0%", "100%"]);
  const pulseLeft = useTransform(scrollYProgress, [0.04, 0.96], ["0%", "100%"]);
  const barScaleX = scrollYProgress;
  const ghostX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const ghostOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 0.04, 0.04, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.02, 0.8, 0.95], [1, 1, 1, 0]);

  const skip = () => {
    const el = ref.current;
    if (!el) return;
    const next = el.offsetTop + el.offsetHeight - window.innerHeight + 2;
    window.scrollTo({ top: next, behavior: "smooth" });
  };

  return (
    <section className="mf" id="pipeline" ref={ref} aria-label="Summary">
      <div className="mf-sticky">
        <motion.div className="mf-ghost" style={{ x: ghostX, opacity: ghostOpacity }}>
          DEVOPS
        </motion.div>

        <div className="pl-card">
          <div className="pl-head">
            <span className="pl-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="pl-run mono">delivery pipeline</span>
          </div>

          <div className="pl-graph">
            <div className="pl-wire">
              <motion.div className="pl-wire-fill" style={{ width: wireFill }} />
              <motion.div className="pl-pulse" style={{ left: pulseLeft }} />
            </div>
            <div className="pl-nodes">
              {STEPS.map((s, i) => (
                <button
                  type="button"
                  key={s.node}
                  onClick={() => goToStep(i)}
                  aria-label={`Jump to ${s.node}`}
                  className={`pl-node${i < active ? " done" : ""}${
                    i === active ? " live" : ""
                  }`}
                >
                  <span className="pl-dot" />
                  <span className="pl-name mono">{s.node}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pl-stage">
            {STEPS.map((s, i) => (
              <Step key={i} step={s} index={i} count={count} progress={scrollYProgress} />
            ))}
          </div>
        </div>

        <div className="mf-track">
          <motion.span style={{ scaleX: barScaleX }} />
        </div>

        <motion.button
          type="button"
          className="mf-hint"
          style={{ opacity: hintOpacity }}
          onClick={skip}
          aria-label="Scroll through the pipeline"
        >
          <span>Scroll</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>
    </section>
  );
}

export default function Manifesto() {
  const [simple, setSimple] = useState(true);

  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 820px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSimple(mqMobile.matches || mqReduce.matches);
    update();
    mqMobile.addEventListener("change", update);
    mqReduce.addEventListener("change", update);
    return () => {
      mqMobile.removeEventListener("change", update);
      mqReduce.removeEventListener("change", update);
    };
  }, []);

  return simple ? <StaticPipeline /> : <ScrollPipeline />;
}
