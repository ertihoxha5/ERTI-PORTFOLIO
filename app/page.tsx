import { Hero } from "@/components/home/Hero";
import { SkillsMarquee } from "@/components/home/SkillsMarquee";
import { FolderCarousel } from "@/components/home/FolderCarousel";
import { Services } from "@/components/home/Services";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CvPrint } from "@/components/home/CvPrint";
import { Philosophy } from "@/components/home/Philosophy";
import { ScrollBand } from "@/components/motion/ScrollBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <SkillsMarquee />
      <FolderCarousel />
      <ScrollBand
        top={["Design", "Build", "Animate", "Ship"]}
        bottom={["React", "Three.js", "Node.js", "TypeScript", "Next.js"]}
      />
      <Services />
      <AboutTeaser />
      <CvPrint />
    </>
  );
}
