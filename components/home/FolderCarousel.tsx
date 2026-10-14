import { FolderOpen, TerminalSquare } from "lucide-react";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { siteConfig } from "@/lib/site";
import { listScript } from "@/lib/terminal";
import { Folder } from "@/components/projects/Folder";
import { FolderLink } from "@/components/projects/FolderOpen";
import { TerminalLink } from "@/components/terminal/TerminalLink";
import { RollText } from "@/components/ui/RollText";

// A full ring needs ~6+ folders; with fewer, a second copy fills the gaps.
const copies = portfolioProjects.length >= 6 ? [0] : [0, 1];
const ring = copies.flatMap((copy) =>
  portfolioProjects.map((project, index) => ({ project, index, copy })),
);

export function FolderCarousel() {
  return (
    <section className="work" aria-labelledby="work-title" data-wash="#3C2D55">
      <div className="shell section-head section-head--split" data-reveal>
        <div>
          <p className="eyebrow">
            <span className="num">(02)</span> Selected work
          </p>
          <h2 id="work-title">
            Every project lives in a <em>folder.</em>
          </h2>
        </div>
        <div className="work-aside">
          <p>
            My top {portfolioProjects.length} of {siteConfig.projectCount}{" "}
            projects. Hover to stop the turntable and peek inside; click and the
            folder opens up to fill the page.
          </p>
          <TerminalLink
            href="/projects"
            script={listScript()}
            className="btn btn--ghost"
          >
            <FolderOpen size={16} aria-hidden="true" />
            <RollText>All projects</RollText>
          </TerminalLink>
        </div>
      </div>

      {/* A turntable: the folders stand on a slowly spinning 3D ring.
          Two copies fill the ring; only the first is exposed to keyboard and
          screen-reader users. Small screens get a swipeable row instead. */}
      <div
        className="folder-stage"
        data-reveal="scale"
        style={{ "--n": ring.length } as React.CSSProperties}
      >
        <p className="folder-stage-word" aria-hidden="true">
          Work<em>.</em>
        </p>
        <div className="folder-turntable" aria-hidden="true">
          <span />
        </div>
        <ul className="folder-ring">
          {ring.map(({ project, index, copy }, i) => (
            <li
              key={`${project.slug}-${copy}`}
              className={copy ? "is-copy" : undefined}
              style={{ "--i": i } as React.CSSProperties}
              aria-hidden={copy ? true : undefined}
            >
              <FolderLink
                href={`/projects/${project.slug}`}
                title={project.title}
                className="folder-link"
                tabIndex={copy ? -1 : undefined}
              >
                <Folder project={project} index={index} />
              </FolderLink>
            </li>
          ))}
        </ul>
      </div>

      <p className="shell work-hint" data-reveal>
        <TerminalSquare size={15} aria-hidden="true" />
        <code>$ open ~/projects/*</code>
        <span>— the turntable stops when you hover</span>
      </p>
    </section>
  );
}
