import { jsonLd } from "./jsonld";
import { PROFILE, SITE } from "./data";
import Nav from "./components/Nav";
import { Below } from "./components/Lazy";
import Hero from "./components/Hero";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <Below />
      </main>
      <footer>
        <div className="wrap foot">
          <nav className="foot-nav" aria-label="Footer">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#tech">Tech stack</a>
            <a href="#work">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skill-check">Skill check</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="/llms.txt">Profile (text)</a>
            <a href={PROFILE.resume}>Resume PDF</a>
          </nav>
          <div className="share" aria-label="Share this profile">
            <span>Share</span>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE)}`}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(SITE)}&text=${encodeURIComponent("Pratik Jadhav — Software Engineer II (React, Next.js, TypeScript)")}`}
              target="_blank"
              rel="noreferrer"
            >
              X
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent("Pratik Jadhav — Frontend Engineer: " + SITE)}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
          <span className="copy">© {new Date().getFullYear()} Pratik Jadhav</span>
        </div>
      </footer>
    </>
  );
}
