"use client";

import { useEffect, useState } from "react";
import { LuX, LuMenu } from "react-icons/lu";
import { PROFILE } from "../data";

const LINKS = [
  ["Home", "#top"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Stack", "#tech"],
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skill check", "#skill-check"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={"nav" + (solid ? " solid" : "")}>
        <a
          href="/"
          className="logo"
          aria-label="Home — reload"
          onClick={(e) => {
            e.preventDefault();
            window.location.assign("/");
          }}
        >
          <span className="mark">PJ</span>
          <span>
            Pratik <em>Jadhav</em>
          </span>
        </a>
        <div className="nav-meta">
          <a href={`tel:${PROFILE.phone.replace(/\s|-/g, "")}`}>{PROFILE.phone}</a>
          <i />
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
        <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
          MENU <LuMenu size={16} aria-hidden />
        </button>
      </header>

      {open && (
          <div className="overlay" onClick={() => setOpen(false)}>
            <div className="menu-card" role="dialog" aria-label="Menu" onClick={(e) => e.stopPropagation()}>
              <div className="menu-head">
                <span>Menu</span>
                <button className="overlay-x" onClick={() => setOpen(false)} aria-label="Close menu">
                  <LuX size={20} aria-hidden />
                </button>
              </div>
              <nav>
                {LINKS.map(([l, h], i) => (
                  <a
                    key={h}
                    href={h}
                    onClick={() => setOpen(false)}
                    className="ov-link"
                    style={{ animationDelay: 0.03 + i * 0.03 + "s" }}
                  >
                    <i>{String(i + 1).padStart(2, "0")}</i> {l}
                  </a>
                ))}
              </nav>
              <div className="overlay-foot">
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
              </div>
            </div>
          </div>
        )}
    </>
  );
}
