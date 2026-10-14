import Image from "next/image";
import { HireButton } from "@/components/ui/HireButton";
import { Words } from "@/components/ui/Words";
import { CountUp } from "@/components/motion/CountUp";
import { RollText } from "@/components/ui/RollText";
import { TerminalLink } from "@/components/terminal/TerminalLink";
import { listScript } from "@/lib/terminal";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { siteConfig } from "@/lib/site";

const orbit = [
  "React",
  "Three.js",
  "Node.js",
  "TypeScript",
  "Next.js",
  "MySQL",
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" data-wash="#0F0E12">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-roles">
            <span>Developer</span>
            <i aria-hidden="true">/</i>
            <span>Designer</span>
            <i aria-hidden="true">/</i>
            <span>Creator</span>
          </p>
          <h1
            id="hero-title"
            className="hero-title"
            aria-label="Designing ideas into digital reality."
          >
            <Words text="Designing ideas" />
            <Words text="into digital" start={2} />
            <Words text="reality." start={4} className="serif" />
          </h1>
          <p className="hero-lede">
            <strong>
              Thoughtful technology. Distinctive experiences. Meaningful impact.
            </strong>{" "}
            I’m Erti, a frontend & full-stack developer in {siteConfig.location}
            , turning ideas into fast web apps and interactive 3D.
          </p>
          <div className="hero-actions">
            <TerminalLink
              href="/projects"
              script={listScript()}
              className="btn btn--accent"
            >
              <RollText>Explore my work</RollText>
              <span className="btn-kbd" aria-hidden="true">
                ~/projects
              </span>
            </TerminalLink>
            <HireButton label="Get in touch" variant="ghost" />
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-halo" aria-hidden="true" />
          <div className="hero-ring" aria-hidden="true">
            <div className="orbit">
              {orbit.map((name, i) => (
                <span
                  key={name}
                  className="orbit-chip"
                  style={
                    {
                      "--a": `${(360 / orbit.length) * i}deg`,
                    } as React.CSSProperties
                  }
                >
                  <span>{name}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="hero-portrait">
            <Image
              src="/photos/erti-cutout.png"
              alt="Erti Hoxha"
              fill
              priority
              sizes="(max-width: 900px) 80vw, 520px"
            />
          </div>
          <div className="hero-card">
            <span className="hero-card-label">
              <span className="dot dot--live" /> Currently building
            </span>
            <strong>{portfolioProjects[0].title}</strong>
            <span>{portfolioProjects[0].category.toLowerCase()}</span>
          </div>
        </div>
      </div>

      <dl className="shell hero-stats">
        {[
          {
            label: "Started CS & Engineering at UBT",
            value: <CountUp from={2000} to={2023} />,
          },
          {
            label: "Developer & design internships",
            value: <CountUp to={2} pad={2} />,
          },
          {
            label: "Projects in the folder",
            value: <CountUp to={portfolioProjects.length} pad={2} />,
          },
          {
            label: "Tools & technologies",
            value: <CountUp to={25} suffix="+" />,
          },
        ].map(({ label, value }, i) => (
          <div key={label} style={{ "--i": i } as React.CSSProperties}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
