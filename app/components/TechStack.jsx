"use client";

import { motion } from "framer-motion";
import Stage from "./Stage";
import { TechIcon } from "./techIcons";
import { TECH_MAJOR } from "../data";

const LABEL = {
  "Microsoft Azure": "Azure",
  "GitHub Actions": "GitHub Actions",
  "GitLab CI/CD": "GitLab CI",
  Kafka: "Apache Kafka",
};

export default function TechStack() {
  return (
    <Stage
      id="tech"
      index="01"
      kicker="Stack"
      title="Tech I use in production"
      sub="The core toolchain behind five years of cloud platform work."
    >
      <div className="tech-grid">
        {TECH_MAJOR.map((t, i) => (
          <motion.div
            key={t}
            className="tech-item"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: (i % 9) * 0.035 }}
          >
            <span className="ti-logo">
              <TechIcon name={t} />
            </span>
            <span className="ti-name">{LABEL[t] || t}</span>
          </motion.div>
        ))}
      </div>
    </Stage>
  );
}
