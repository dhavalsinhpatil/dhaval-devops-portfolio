"use client";

import { motion } from "framer-motion";

export default function Section({ id, index, kicker, title, sub, narrow, children }) {
  return (
    <section id={id} className="sec">
      <div className={narrow ? "wrap narrow" : "wrap"}>
        <motion.header
          className="sec-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="kicker">
            <i>{index}</i> {kicker}
          </span>
          <h2>{title}</h2>
          {sub && <p>{sub}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  );
}
