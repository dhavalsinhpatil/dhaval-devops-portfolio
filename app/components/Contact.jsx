"use client";

import { motion } from "framer-motion";
import { LuMail, LuLinkedin, LuGithub, LuFileText } from "react-icons/lu";
import Stage from "./Stage";
import Magnetic from "./Magnetic";
import MailMenu from "./MailMenu";
import { PROFILE } from "../data";

export default function Contact() {
  return (
    <Stage id="contact" index="07" kicker="Contact" title="Let's talk" narrow>
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <div className="cc-tag">Open to opportunities</div>
        <h2>Available for DevOps &amp; Platform roles.</h2>
        <p>
          Reach out for infrastructure, Kubernetes, CI/CD and cloud automation work. I
          usually reply within a day.
        </p>
        <div className="cta">
          <MailMenu subject="Role opportunity for you" label="Email me" className="btn primary" />
          <Magnetic className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <LuLinkedin size={15} aria-hidden /> LinkedIn
          </Magnetic>
          <Magnetic className="btn" href={PROFILE.github} target="_blank" rel="noreferrer">
            <LuGithub size={15} aria-hidden /> GitHub
          </Magnetic>
          <Magnetic className="btn" href={PROFILE.resume} target="_blank" rel="noreferrer">
            <LuFileText size={15} aria-hidden /> Résumé
          </Magnetic>
        </div>
        <div className="cc-foot mono">
          {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
        </div>
      </motion.div>
    </Stage>
  );
}
