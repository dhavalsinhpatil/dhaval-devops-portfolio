"use client";

import SkillSearch from "./SkillSearch";
import { Stats, Marquee, Services, About, Tech, Work, Experience, Faq, Contact } from "./Sections";

export default function Below() {
  return (
    <>
      <Stats />
      <Marquee />
      <Services />
      <About />
      <Tech />
      <Work />
      <Experience />
      <SkillSearch />
      <Faq />
      <Contact />
    </>
  );
}
