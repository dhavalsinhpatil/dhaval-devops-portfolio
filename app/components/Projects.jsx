"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Stage from "./Stage";
import { TechIcon } from "./techIcons";
import { PROJECTS } from "../data";

function TiltCard({ p, i }) {
  const ref = useRef(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 8);
    rx.set((0.5 - py) * 8);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      ref={ref}
      className="proj-card"
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    >
      <span className="spot" />
      <div className="pt">{p.title}</div>
      <div className="ps">{p.sub}</div>
      <div className="pd">{p.desc}</div>
      <ul>
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <div className="proj-tags">
        {p.tags.map((t) => (
          <span className="chip" key={t}>
            <TechIcon name={t} size={12} style={{ marginRight: 5, verticalAlign: "-2px" }} />
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Stage
      id="projects"
      index="05"
      kicker="Selected work"
      title="Projects"
      sub="Enterprise platforms I built and ran."
    >
      <div className="proj-grid">
        {PROJECTS.map((p, i) => (
          <TiltCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </Stage>
  );
}
