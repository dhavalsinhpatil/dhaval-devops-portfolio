import Background from "./components/Background";
import { CursorGlow, Nav, Rail, Curtain } from "./components/Chrome";
import NoticeBadge from "./components/NoticeBadge";
import Watchers from "./components/Watchers";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Stats from "./components/Stats";
import TechStack from "./components/TechStack";
import Marquee from "./components/Marquee";
import Skills from "./components/Skills";
import SkillSearch from "./components/SkillSearch";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Extras from "./components/Extras";
import Contact from "./components/Contact";
import { PROFILE } from "./data";

export default function Page() {
  return (
    <>
      <Curtain />
      <Background />
      <CursorGlow />
      <Rail />
      <NoticeBadge />
      <Watchers />
      <Nav resume={PROFILE.resume} />

      <main>
        <Hero />
        <Manifesto />
        <Stats />
        <TechStack />
        <Marquee />
        <Skills />
        <SkillSearch />
        <Experience />
        <Projects />
        <Extras />
        <Contact />
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Dhavalsinh Dhanaji Patil</span>
          <span>Next.js · Framer Motion · Vercel</span>
          <span>dhavalsinh.vercel.app</span>
        </div>
      </footer>
    </>
  );
}
