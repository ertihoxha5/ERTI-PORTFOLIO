import type { Metadata } from "next";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { projectScript } from "@/lib/terminal";
import { Cabinet } from "@/components/projects/Cabinet";
import { TerminalLink } from "@/components/terminal/TerminalLink";
import { Words } from "@/components/ui/Words";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Erti Hoxha’s web applications, 3D simulations, and digital experiences — one folder per project.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero shell">
        <div>
          <p className="eyebrow">
            <span className="num">~/</span> projects
          </p>
          <h1 aria-label="Ideas, made real.">
            <Words text="Ideas," />
            <Words text="made real." start={1} className="serif" />
          </h1>
          <p className="page-lede">
            I’ve built {siteConfig.projectCount} projects — these are the top{" "}
            {portfolioProjects.length} I decided to share with you. Scroll to
            flip through the folders, hover to pull the papers out, click to
            open one.
          </p>
          <p className="top-pick" aria-hidden="true">
            <span>top {portfolioProjects.length}</span>
            <small>of {siteConfig.projectCount}</small>
          </p>
        </div>
        <div className="mini-terminal" aria-label="Project directory listing">
          <div className="terminal-bar">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>zsh — ~/projects</span>
          </div>
          <div className="terminal-body">
            <p>
              <span className="t-user">erti@portfolio</span>{" "}
              <span className="t-cwd">~/projects</span>{" "}
              <span className="t-sign">$</span> ls -la
            </p>
            {portfolioProjects.map((project, i) => (
              <p
                key={project.slug}
                className="ls-row"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="t-dim">drwxr-xr-x</span>
                <span className="t-dim">{project.tech.length} items</span>
                <TerminalLink
                  href={`/projects/${project.slug}`}
                  script={projectScript(project.slug)}
                  className="t-link"
                  data-tone={project.tone}
                >
                  {project.slug}/
                </TerminalLink>
              </p>
            ))}
            <p className="t-dim">
              # …and {siteConfig.projectCount} in total. The rest stay in the
              drawer.
            </p>
            <p>
              <span className="t-user">erti@portfolio</span>{" "}
              <span className="t-cwd">~/projects</span>{" "}
              <span className="t-sign">$</span>
              <span className="t-caret" aria-hidden="true" />
            </p>
          </div>
        </div>
      </section>

      <Cabinet projects={portfolioProjects} />
    </>
  );
}
