"use client";

import { motion } from "framer-motion";
import Stage from "./Stage";
import { Stagger, Item } from "./Reveal";
import { TechIcon } from "./techIcons";
import { SKILLS } from "../data";

export default function Skills() {
  return (
    <Stage
      id="skills"
      index="02"
      kicker="Toolbox"
      title="Skills & tools"
      sub="Grouped by area — five years of hands-on work across two clouds."
    >
      <Stagger className="skill-grid" stagger={0.05}>
        {SKILLS.map((s) => (
          <Item key={s.label}>
            <motion.div
              className="skill-card"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="k">
                <span>{s.label}</span>
                <span className="k-count mono">{s.items.length}</span>
              </div>
              <div className="chips">
                {s.items.map((it) => (
                  <span className="chip" key={it}>
                    <TechIcon
                      name={it}
                      size={13}
                      style={{ marginRight: 6, verticalAlign: "-2px" }}
                    />
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          </Item>
        ))}
      </Stagger>
    </Stage>
  );
}
