"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { LuCheck } from "react-icons/lu";

export default function Stage({ id, index, kicker, title, sub, children, narrow }) {
  const headRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [passed, setPassed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: headRef,
    offset: ["start 30%", "start start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setPassed(v >= 0.98);
  });

  const state = passed ? "passed" : inView ? "running" : "pending";

  return (
    <section className="stage" id={id}>
      <motion.span
        className={`stage-node ${state}`}
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        viewport={{ amount: 0.1, margin: "-40% 0px -40% 0px" }}
      >
        <b>
          <LuCheck size={9} strokeWidth={4} aria-hidden />
        </b>
      </motion.span>

      <div className={`wrap${narrow ? " wrap--narrow" : ""}`}>
        <motion.header
          ref={headRef}
          className="stage-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <div className="stage-kicker">
            {index && <span className="stage-index">{index}</span>}
            <span>{kicker}</span>
            <span className={`stage-flag ${state}`}>
              {state === "passed" ? "passed" : state === "running" ? "running" : "queued"}
            </span>
          </div>
          <h2 className="stage-title">{title}</h2>
          {sub && <p className="stage-sub">{sub}</p>}
          <div className="stage-rule">
            <motion.i
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            />
          </div>
        </motion.header>
        {children}
      </div>
    </section>
  );
}
