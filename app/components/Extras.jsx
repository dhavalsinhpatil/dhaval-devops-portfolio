"use client";

import { motion } from "framer-motion";
import { LuBadgeCheck } from "react-icons/lu";
import Stage from "./Stage";
import { CERTS } from "../data";

const EDU = [
  "B.E. Computer Science — Pune University (2017–2021)",
  "Languages: English, Hindi, Marathi",
  "Availability: Immediate",
];

export default function Extras() {
  return (
    <Stage id="extras" index="06" kicker="Credentials" title="Certifications & education">
      <div className="duo">
        <motion.div
          className="panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h3>Certifications</h3>
          <ul>
            {CERTS.map((c) => (
              <li key={c}>
                <LuBadgeCheck size={15} aria-hidden /> {c}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className="panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <h3>Education &amp; languages</h3>
          <ul>
            {EDU.map((c) => (
              <li key={c}>
                <LuBadgeCheck size={15} aria-hidden /> {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Stage>
  );
}
