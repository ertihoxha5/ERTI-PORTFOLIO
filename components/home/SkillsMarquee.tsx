import { skills, type SkillItem } from "@/lib/skills";
import { TechIcon } from "@/components/ui/TechIcon";

function Row({ items, reverse }: { items: SkillItem[]; reverse?: boolean }) {
  // The list is rendered twice so the CSS loop is seamless; the copy is hidden from AT.
  return (
    <div className={`marquee${reverse ? " marquee--reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          className="marquee-track"
          aria-hidden={copy === 1 ? true : undefined}
        >
          {items.map((skill) => (
            <li
              key={skill.name}
              className="skill-chip"
              data-group={skill.group}
            >
              <span className="skill-icon">
                <TechIcon name={skill.name} size={18} />
              </span>
              {skill.name}
              <span className="skill-group">{skill.group}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function SkillsMarquee() {
  const half = Math.ceil(skills.length / 2);
  return (
    <section
      className="skills"
      aria-labelledby="skills-title"
      data-wash="#4A3768"
    >
      <div className="shell section-head" data-reveal>
        <p className="eyebrow">
          <span className="num">(01)</span> Toolbox
        </p>
        <h2 id="skills-title">
          The tools I reach for, <em>every day.</em>
        </h2>
      </div>
      <div className="skills-rows" data-reveal="blur">
        <Row items={skills.slice(0, half)} />
        <Row items={skills.slice(half)} reverse />
      </div>
    </section>
  );
}
