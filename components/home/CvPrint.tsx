import { Download, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { experience } from "@/lib/experience";
import { RollText } from "@/components/ui/RollText";

const stats = [
  { value: "BSc", label: "Computer Science & Engineering, UBT 2026" },
  { value: "3", label: "roles: design, full-stack, teaching" },
  { value: "60", label: "students taught to build with AI" },
  { value: "4", label: "languages: Albanian, English, German, Italian" },
];

/**
 * "Download CV" on the home page: a printer slot that prints a miniature of
 * the real one-page CV as the section scrolls in, then stamps it. The paper
 * itself is the download link; a second button opens it in a new tab.
 */
export function CvPrint() {
  const roles = [...experience].reverse().filter((e) => e.type !== "EDUCATION");
  return (
    <section
      className="cv-section shell"
      aria-labelledby="cv-title"
      data-wash="#17121F"
    >
      <div className="cv-copy" data-reveal="left">
        <p className="eyebrow">
          <span className="num">(05)</span> The paperwork
        </p>
        <h2 id="cv-title">
          One page. <em>Fresh off the press.</em>
        </h2>
        <p>
          Everything on this site, condensed to a single page — updated with my
          latest role. Grab it for your records or your hiring team.
        </p>
        <dl className="cv-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
        <div className="hero-actions">
          <a className="btn btn--accent" href={siteConfig.cvPath} download>
            <Download size={16} aria-hidden="true" />
            <RollText>Download CV</RollText>
          </a>
          <a
            className="btn btn--ghost"
            href={siteConfig.cvPath}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} aria-hidden="true" />
            <RollText>Open in a new tab</RollText>
          </a>
        </div>
      </div>

      <div className="cv-printer" data-reveal>
        <div className="cv-slot" aria-hidden="true">
          <span className="cv-led" />
          <span className="cv-slot-label">EH · printing cv.pdf</span>
        </div>
        <div className="cv-tray">
          <a
            className="cv-paper"
            href={siteConfig.cvPath}
            download
            aria-label="Download CV (PDF)"
          >
            <span className="cv-doc" aria-hidden="true">
              <span className="cv-doc-name">Erti Hoxha</span>
              <span className="cv-doc-contact">
                Prishtina, Kosovo · ertihoxha.com
              </span>
              <span className="cv-doc-h">Summary</span>
              <span className="cv-doc-p">
                <mark>Computer Science and Engineering graduate</mark> and
                full-stack developer building web and mobile apps with React,
                React Native, Node.js, Express.js and MySQL.
              </span>
              <span className="cv-doc-h">Experience</span>
              {roles.map((r) => (
                <span key={r.organization} className="cv-doc-row">
                  <b>{r.organization}</b>
                  <i>{r.dates}</i>
                  <span>{r.role}</span>
                </span>
              ))}
              <span className="cv-doc-p">
                Co-delivered Build With AI cohorts reaching{" "}
                <mark>60 students</mark>.
              </span>
              <span className="cv-doc-h">Education</span>
              <span className="cv-doc-row">
                <b>UBT</b>
                <i>2023 – 2026</i>
                <span>BSc Computer Science &amp; Engineering</span>
              </span>
              <span className="cv-doc-h">Skills</span>
              <span className="cv-doc-p">
                React · React Native · Node.js · Express.js · MySQL · REST APIs
                · Git · Prompt engineering · Agile
              </span>
              <span className="cv-doc-lines" />
            </span>
            <span className="cv-stamp" aria-hidden="true">
              2026
              <small>edition</small>
            </span>
            <span className="cv-grab" aria-hidden="true">
              <Download size={14} /> click to download
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
