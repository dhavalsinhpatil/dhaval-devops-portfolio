"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { LuCheck, LuArrowUpRight } from "react-icons/lu";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <motion.div className="scroll-bar" style={{ scaleX: x }} />;
}

export function PipelineSpine() {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const top = useTransform(s, [0, 1], ["0%", "100%"]);
  return (
    <div className="pipe" aria-hidden>
      <motion.div className="pipe-fill" style={{ scaleY: s }} />
      <motion.div className="pipe-pulse" style={{ top }} />
    </div>
  );
}

export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="cursor-glow" />;
}

export function Curtain() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="curtain"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="mark"
            initial={{ width: 0 }}
            animate={{ width: "14ch" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          >
            initializing…
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const LINKS = [
  ["pipeline", "summary"],
  ["skills", "skills"],
  ["skill-check", "check skills"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["extras", "credentials"],
  ["contact", "contact"],
];

const RAIL_IDS = ["top", ...LINKS.map(([id]) => id)];

// scroll-position based: monotonic, so it tracks correctly both directions
function useActiveIndex() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setIdx(RAIL_IDS.length); // everything passed
        return;
      }
      let next = 0;
      for (let i = 0; i < RAIL_IDS.length; i++) {
        const el = document.getElementById(RAIL_IDS[i]);
        if (el && el.offsetTop <= line) next = i;
      }
      setIdx(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return idx;
}

function useActiveSection() {
  const idx = useActiveIndex();
  return RAIL_IDS[Math.min(idx, RAIL_IDS.length - 1)];
}

export function Rail() {
  const activeIdx = useActiveIndex();
  const nodes = [["top", "start"], ...LINKS];

  return (
    <nav className="rail" aria-label="Pipeline stages">
      <i className="rail-wire" />
      <i
        className="rail-fill"
        style={{
          height: `${(Math.min(activeIdx, nodes.length - 1) / (nodes.length - 1)) * 100}%`,
        }}
      />
      {nodes.map(([id, label], i) => {
        const state = i < activeIdx ? "passed" : i === activeIdx ? "running" : "pending";
        return (
          <a key={id} href={`#${id}`} className={`rail-stage ${state}`}>
            <span className="rail-dot">
              <b>
                <LuCheck size={8} strokeWidth={4} aria-hidden />
              </b>
            </span>
            <span className="rail-label">{label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function Nav({ resume }) {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className={`nav${scrolled ? " scrolled" : ""}`}
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
    >
      <div className="wrap">
        <a className="brand mono" href="#top">
          dhaval<b>@</b>devops<span style={{ color: "var(--dim)" }}>:~$</span>
        </a>
        <div className="links">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
              {label}
            </a>
          ))}
        </div>
        <a className="resume-btn" href={resume} target="_blank" rel="noreferrer">
          Résumé <LuArrowUpRight size={14} aria-hidden />
        </a>
      </div>
    </motion.nav>
  );
}
