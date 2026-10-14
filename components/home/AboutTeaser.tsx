import Image from "next/image";
import Link from "next/link";
import { RollText } from "@/components/ui/RollText";
import { ArrowSwap } from "@/components/ui/ArrowSwap";
import { experience } from "@/lib/experience";

export function AboutTeaser() {
  return (
    <section
      className="about-teaser shell"
      aria-labelledby="about-teaser-title"
      data-wash="#1F182B"
    >
      <figure className="about-teaser-photo" data-reveal="scale">
        <Image
          src="/photos/erti-office.jpg"
          alt="Erti Hoxha working at his desk"
          fill
          sizes="(max-width: 900px) 92vw, 520px"
        />
        <figcaption>
          <span className="dot dot--live" /> Behind the code
        </figcaption>
      </figure>
      <div className="about-teaser-copy" data-reveal="right">
        <p className="eyebrow">
          <span className="num">(04)</span> The story so far
        </p>
        <h2 id="about-teaser-title">
          A designer’s eye. <em>A builder’s hands.</em>
        </h2>
        <p>
          I started in graphic design, fell for code, and never stopped
          building. Now a Computer Science &amp; Engineering graduate from UBT,
          I build web and mobile apps — and teach young people to build with AI.
        </p>
        <ol className="mini-timeline">
          {experience.map((item) => (
            <li key={item.year}>
              <span>{item.year}</span>
              <strong>{item.role}</strong>
              <em>{item.organization}</em>
            </li>
          ))}
        </ol>
        <Link href="/about" className="btn btn--ghost">
          <RollText>Read the full story</RollText>
          <ArrowSwap />
        </Link>
      </div>
    </section>
  );
}
