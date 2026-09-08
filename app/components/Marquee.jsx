"use client";

import { MARQUEE } from "../data";
import { TechIcon } from "./techIcons";

export default function Marquee() {
  const doubled = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {doubled.map((t, i) => (
          <span key={i}>
            <TechIcon name={t} size={18} style={{ opacity: 0.85 }} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
