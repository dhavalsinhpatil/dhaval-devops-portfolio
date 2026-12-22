"use client";

import { LuPlay, LuDownload } from "react-icons/lu";
import Sphere from "./Sphere";
import MailMenu from "./MailMenu";
import { PROFILE } from "../data";

function Copy({ cls = "hero-copy" }) {
  const H = "h1";
  return (
        <div className={cls}>
          <span className="tag fu" style={{ animationDelay: "0.05s" }}>
            <i /> Frontend Engineer · Pune, India
          </span>
          <H className="fu title" style={{ animationDelay: "0.1s" }}>
            <span className="o">Pratik Jadhav</span>
            <span className="role">Software Engineer II</span>
          </H>
          <h3 className="fu" style={{ animationDelay: "0.16s" }}>React.js · Next.js · TypeScript · JavaScript</h3>
          <p className="fu" style={{ animationDelay: "0.22s" }}>
            4.4+ years building fast, accessible interfaces for betting, casino, social, e-commerce
            and e-learning products — component architecture, state management and performance.
          </p>
          <div className="hero-cta fu" style={{ animationDelay: "0.28s" }}>
            <MailMenu label="Let's talk" icon={false} subject="Let's talk" />
            <a className="btn ghost" href={PROFILE.resume} target="_blank" rel="noreferrer">
              <LuDownload size={15} aria-hidden /> Resume
            </a>
            <a className="play" href="#work" aria-label="See my work">
              <LuPlay size={14} aria-hidden />
            </a>
          </div>
        </div>
  );
}

export default function Hero() {
  return (
    <>
    <section id="top" className="hero">
      <div className="hero-stick">
      <div className="hero-glow" aria-hidden />
      <div className="wrap hero-grid">
        <Copy />
        <div className="hero-art fade-in">
          <Sphere />
        </div>
      </div>
      <div className="hero-foot wrap">
        <span className="bar" />
        <a href="#services">SCROLL</a>
        <a href="#work">NEXT</a>
      </div>
      </div>
    </section>
        </>
  );
}
