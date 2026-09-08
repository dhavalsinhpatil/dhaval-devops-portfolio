"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Stage from "./Stage";
import { TechIcon } from "./techIcons";
import { EXPERIENCE } from "../data";

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const scaleY = useTransform(fill, [0, 1], [0, 1]);

  return (
    <Stage
      id="experience"
      index="04"
      kicker="Career"
      title="Experience"
      sub="Where I've worked and what I shipped."
    >
      <div className="timeline" ref={ref}>
        <div className="spine">
          <motion.i style={{ scaleY }} />
        </div>
        {EXPERIENCE.map((e, idx) => (
          <motion.div
            key={e.title}
            className="tl-item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <div className="tl-card">
              <div className="tl-head">
                <div>
                  <div className="role">{e.title}</div>
                  <div className="org">{e.org}</div>
                </div>
                <div className="date mono">{e.date}</div>
              </div>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="tl-stack">
                {e.stack.map((s) => (
                  <span className="chip" key={s}>
                    <TechIcon name={s} size={12} style={{ marginRight: 5, verticalAlign: "-2px" }} />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Stage>
  );
}
