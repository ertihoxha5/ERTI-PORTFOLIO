import {
  ArrowUpRight,
  Box,
  MonitorSmartphone,
  PenTool,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import { TagList } from "@/components/ui/TechIcon";

type Service = {
  title: string;
  text: string;
  tags: string[];
  icon: LucideIcon;
  /** Bento cell shape: wide cards span two columns. */
  size: "wide" | "square";
};

const services: Service[] = [
  {
    title: "Frontend development",
    text: "Fast, accessible interfaces in React and Next.js that feel clear on every screen.",
    tags: ["React", "Next.js", "TypeScript"],
    icon: MonitorSmartphone,
    size: "wide",
  },
  {
    title: "Full-stack web apps",
    text: "From database to deploy — APIs, auth, and real-time features with Node and SQL.",
    tags: ["Node.js", "Express", "MySQL"],
    icon: ServerCog,
    size: "square",
  },
  {
    title: "Interactive 3D",
    text: "Turning complex systems into experiences you can explore with Three.js.",
    tags: ["Three.js", "R3F", "Zustand"],
    icon: Box,
    size: "square",
  },
  {
    title: "Interface design",
    text: "A graphic-design background means layouts, hierarchy, and detail come first.",
    tags: ["UI / UX", "Illustrator", "Photoshop"],
    icon: PenTool,
    size: "wide",
  },
];

export function Services() {
  return (
    <section
      className="services shell"
      aria-labelledby="services-title"
      data-wash="#281F38"
    >
      <div className="section-head" data-reveal>
        <p className="eyebrow">
          <span className="num">(03)</span> What I do
        </p>
        <h2 id="services-title">
          Ideas in. <em>Working software</em> out.
        </h2>
      </div>
      {/* Bento grid: wide, square, square, wide. The first card is the featured one. */}
      <ol className="service-grid">
        {services.map(({ title, text, tags, icon: Icon, size }, i) => (
          <li
            key={title}
            className={`service-card service-card--${size}${i === 0 ? " service-card--featured" : ""}`}
            data-reveal="tilt"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="service-bignum" aria-hidden="true">
              0{i + 1}
            </span>
            <div className="service-top">
              <span className="service-icon" aria-hidden="true">
                <Icon size={26} strokeWidth={1.6} />
              </span>
              <ArrowUpRight
                className="service-arrow"
                size={22}
                aria-hidden="true"
              />
            </div>
            <div className="service-body">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <TagList items={tags} />
          </li>
        ))}
      </ol>
    </section>
  );
}
