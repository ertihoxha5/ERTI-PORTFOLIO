import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { TechMarquee } from "@/components/ui/TechMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Work />
      <SectionDivider />
      <Certifications />
      <SectionDivider />
      <Contact />
    </>
  );
}