import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { Storyline } from "@/components/about/Storyline";
import { HireButton } from "@/components/ui/HireButton";
import { RollText } from "@/components/ui/RollText";
import { Words } from "@/components/ui/Words";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { siteConfig } from "@/lib/site";
import { TagList } from "@/components/ui/TechIcon";

export const metadata: Metadata = {
  title: "About — the story so far",
  description:
    "Erti Hoxha’s story: from graphic design to Computer Science at UBT, full-stack internships, teaching, and building interactive web apps.",
  alternates: { canonical: "/about" },
};

type Chapter = {
  when: string;
  title: string;
  place?: string;
  text: string;
  tags: string[];
  scene: "swatches" | "books" | "code" | "classroom" | "folders" | "next";
};

const chapters: Chapter[] = [
  {
    when: "2023",
    title: "Choosing the craft",
    place: "UBT · BSc Computer Science & Engineering, 2023 – 2026",
    text: "Software engineering, web and mobile development, databases and AI. I built full-stack apps with React, React Native, Node.js and MySQL, and led group projects with Agile — sprints, requirements, check-ins, delivered on schedule.",
    tags: ["React Native", "Node.js", "MySQL", "Agile"],
    scene: "books",
  },
  {
    when: "2024",
    title: "Learning to see",
    place: "Adliens Agency · Graphic Design & Social Media Intern",
    text: "Before shipping code, I shipped visuals: social posts, banners, campaign visuals and branding concepts, planned and scheduled across platforms. It taught me that hierarchy, spacing and detail are what make people trust a product.",
    tags: ["Branding", "Social media", "Campaign design", "Visual design"],
    scene: "swatches",
  },
  {
    when: "2025",
    title: "Building for real",
    place: "Tectigon Academy · Full Stack Developer Intern",
    text: "Responsive full-stack web apps from planning to deployment in an agile team: React interfaces, REST APIs, MySQL with Node.js and Express.js, plus debugging, testing and Git. Design sense, meet engineering discipline.",
    tags: ["React", "Node.js", "Express.js", "MySQL", "Git"],
    scene: "code",
  },
  {
    when: "2026",
    title: "Teaching with AI",
    place: "Digital School · Teaching Assistant",
    text: "I co-taught two 4-week Build With AI cohorts — ages 8–11 in July, 12–18 in August — reaching 60 students: prompt engineering, AI ethics, and AI-powered projects from first idea to finished work. Explaining an idea is the fastest way to really understand it.",
    tags: [
      "Prompt engineering",
      "AI ethics",
      "Mentoring",
      "ChatGPT",
      "Lovable",
    ],
    scene: "classroom",
  },
  {
    when: "Now",
    title: "Making complex things clear",
    place: "Independent projects",
    text: `Digital twins, AI decision tools, 3D simulators, games. ${siteConfig.projectCount} projects so far — ${portfolioProjects.length} of them in this portfolio — each one trying to make something complicated feel simple.`,
    tags: portfolioProjects.map((p) => p.title),
    scene: "folders",
  },
  {
    when: "Next",
    title: "Your project?",
    text: "The next chapter isn’t written yet. If you’re building something and need a developer who cares how it looks and how it works — let’s talk.",
    tags: [],
    scene: "next",
  },
];

function Scene({ kind }: { kind: Chapter["scene"] }) {
  switch (kind) {
    case "swatches":
      return (
        <div className="scene scene--swatches" aria-hidden="true">
          {["#58427C", "#6C7653", "#BFAFD4", "#F7F5EF", "#24202C"].map(
            (c, i) => (
              <span
                key={c}
                style={{ background: c, "--i": i } as React.CSSProperties}
              />
            ),
          )}
        </div>
      );
    case "books":
      return (
        <div className="scene scene--books" aria-hidden="true">
          {["Algorithms", "Databases", "Networks", "Software Eng."].map(
            (b, i) => (
              <span key={b} style={{ "--i": i } as React.CSSProperties}>
                {b}
              </span>
            ),
          )}
        </div>
      );
    case "code":
      return (
        <pre className="scene scene--code" aria-hidden="true">
          <code>
            <span className="t-dim">{"// first real feature"}</span>
            {"\n"}
            <span className="t-accent">app</span>.get(
            <span className="t-ok">{"'/api/tasks'"}</span>, async (req, res)
            =&gt; {"{"}
            {"\n  "}const rows = await db.query(sql);
            {"\n  "}res.json(rows);
            {"\n"}
            {"});"}
          </code>
        </pre>
      );
    case "classroom":
      return (
        <div className="scene scene--board" aria-hidden="true">
          <span>for (let i = 0; i &lt; you.questions; i++)</span>
          <span>{"  explain(idea[i]);"}</span>
        </div>
      );
    case "folders":
      return (
        <div className="scene scene--folders" aria-hidden="true">
          {portfolioProjects.map((p, i) => (
            <span
              key={p.slug}
              data-tone={p.tone}
              style={{ "--i": i } as React.CSSProperties}
            />
          ))}
        </div>
      );
    default:
      return (
        <div className="scene scene--next" aria-hidden="true">
          <span>?</span>
        </div>
      );
  }
}

export default function AboutPage() {
  return (
    <>
      <section className="about-hero shell">
        <div className="about-hero-copy">
          <p className="eyebrow">
            <span className="dot dot--live" /> About · {siteConfig.location}
          </p>
          <h1 aria-label="The story so far.">
            <Words text="The story" />
            <Words text="so far." start={2} className="serif" />
          </h1>
          <p className="page-lede">
            Designer turned developer. Graduate, intern, teacher, builder.
            Here’s how the pieces came together — scroll to follow along.
          </p>
          <div className="hero-actions">
            <a className="btn btn--ghost" href={siteConfig.cvPath} download>
              <Download size={16} aria-hidden="true" />
              <RollText>Download CV</RollText>
            </a>
            <a className="scroll-cue" href="#story">
              <ArrowDown size={16} aria-hidden="true" /> Start reading
            </a>
          </div>
        </div>
        <figure className="about-hero-photo">
          <Image
            src="/photos/erti-portrait.webp"
            alt="Portrait of Erti Hoxha"
            fill
            priority
            sizes="(max-width: 900px) 80vw, 440px"
          />
          <figcaption>
            <strong>Erti Hoxha</strong>
            <span>Frontend & full-stack developer</span>
          </figcaption>
        </figure>
      </section>

      <section id="story" className="story shell" aria-label="Story">
        <Storyline>
          {chapters.map((chapter, i) => (
            <li key={chapter.title} className="chapter">
              <span className="chapter-dot" aria-hidden="true" />
              <div className="chapter-when">
                <span className="chapter-num">
                  Chapter {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`chapter-year${chapter.when.length > 6 ? " chapter-year--word" : ""}`}
                >
                  {chapter.when}
                </span>
              </div>
              <div className="chapter-card spot" data-reveal>
                <Scene kind={chapter.scene} />
                <h2>{chapter.title}</h2>
                {chapter.place && (
                  <p className="chapter-place">{chapter.place}</p>
                )}
                <p>{chapter.text}</p>
                {chapter.tags.length > 0 && <TagList items={chapter.tags} />}
                {chapter.scene === "next" && (
                  <HireButton label="Write it with me" />
                )}
              </div>
            </li>
          ))}
        </Storyline>
      </section>

      <section className="values shell" aria-labelledby="values-title">
        <div className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="num">(✦)</span> How I work
          </p>
          <h2 id="values-title">
            Useful first. <em>Beautiful always.</em>
          </h2>
        </div>
        <div className="values-grid">
          {[
            [
              "Start with the problem",
              "Every project begins with a real question — the interface is how we answer it.",
            ],
            [
              "Sweat the details",
              "Spacing, motion, and copy are part of the product, not decoration.",
            ],
            [
              "Keep it fast",
              "Performance is a feature. Pages should feel instant on any device.",
            ],
            [
              "Share what I learn",
              "Teaching keeps me honest and helps others find their way into tech.",
            ],
          ].map(([title, text], i) => (
            <div
              key={title}
              className="value spot"
              data-reveal="scale"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="value-num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
