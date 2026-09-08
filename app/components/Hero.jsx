"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuMapPin, LuMail, LuLinkedin, LuGithub, LuArrowUpRight, LuArrowRight } from "react-icons/lu";
import Magnetic from "./Magnetic";
import MailMenu from "./MailMenu";
import { PROFILE, gmail } from "../data";

const PHRASES = [
  "terraform apply --auto-approve",
  "kubectl rollout status deploy/api",
  "argocd app sync platform --prune",
  "helm upgrade --install web ./chart",
  "aws eks update-kubeconfig --name prod",
];

function useTyped(phrases, speed = 55, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = phrases[i % phrases.length];
    let t;
    if (!del && text === full) {
      t = setTimeout(() => setDel(true), pause);
    } else if (del && text === "") {
      setDel(false);
      setI((v) => v + 1);
    } else {
      t = setTimeout(
        () => setText(full.slice(0, del ? text.length - 1 : text.length + 1)),
        del ? speed / 2 : speed
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, phrases, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTyped(PHRASES);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const ghostX = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <header className="hero" id="top" ref={ref}>
      <motion.div className="hero-ghost" style={{ x: ghostX }} aria-hidden>
        DEVOPS
      </motion.div>

      <motion.div className="wrap" style={{ y, opacity, scale }}>
        <motion.div
          className="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <span className="dot" />
          Available for DevOps / Platform Engineering roles
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Dhavalsinh Patil
        </motion.h1>

        <motion.div
          className="typed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.55 }}
        >
          <span style={{ color: "var(--good)" }}>~/prod</span>{" "}
          <span style={{ color: "var(--dim)" }}>$</span> {typed}
          <span className="caret" />
        </motion.div>

        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65 }}
        >
          {PROFILE.summary}
        </motion.p>

        <motion.div
          className="cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75 }}
        >
          <Magnetic className="btn primary" href={PROFILE.resume} target="_blank" rel="noreferrer">
            Download Résumé <LuArrowUpRight size={16} aria-hidden />
          </Magnetic>
          <Magnetic className="btn" href="#projects">
            View Projects <LuArrowRight size={16} aria-hidden />
          </Magnetic>
          <MailMenu className="btn" label="Get in touch" icon={false} />
        </motion.div>

        <motion.div
          className="quicklinks"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.85 }}
        >
          <span>
            <LuMapPin size={14} aria-hidden /> {PROFILE.location}
          </span>
          <a href={gmail()} target="_blank" rel="noreferrer">
            <LuMail size={14} aria-hidden /> {PROFILE.email}
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <LuLinkedin size={14} aria-hidden /> LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <LuGithub size={14} aria-hidden /> GitHub
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ opacity }}
      >
        <span className="mouse" />
        SCROLL
      </motion.div>
    </header>
  );
}
