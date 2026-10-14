import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/lib/portfolio-projects";

/** Generated artwork for projects that don't have a screenshot yet. */
export function ProjectArt({ project }: { project: PortfolioProject }) {
  return (
    <div className="project-art" aria-hidden="true">
      <span className="project-art-grid" />
      <span className="project-art-title">{project.title}</span>
      <span className="project-art-code">
        {project.tech.slice(0, 3).map((t) => (
          <i key={t}>{`import ${t.replace(/[^a-z]/gi, "")}`}</i>
        ))}
      </span>
    </div>
  );
}

/**
 * A project rendered as a folder. On hover/focus the front flap tilts open
 * and three "files" (preview, README, stack) fan out as a sneak peek.
 */
export function Folder({
  project,
  index,
  size = "md",
}: {
  project: PortfolioProject;
  index: number;
  size?: "md" | "lg";
}) {
  return (
    <div className={`folder folder--${size}`} data-tone={project.tone} data-folder>
      <div className="folder-back" />
      <div className="folder-file folder-file--stack" aria-hidden="true">
        <span className="file-name">stack.json</span>
        <code>
          {"{\n"}
          {project.tech.slice(0, 4).map((t) => `  "${t}",\n`)}
          {"}"}
        </code>
      </div>
      <div className="folder-file folder-file--readme" aria-hidden="true">
        <span className="file-name">README.md</span>
        <strong># {project.title}</strong>
        <p>{project.description}</p>
      </div>
      <div className="folder-file folder-file--preview" aria-hidden="true">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes={size === "lg" ? "(max-width: 760px) 80vw, 520px" : "320px"}
          />
        ) : (
          <ProjectArt project={project} />
        )}
      </div>
      <div className="folder-front">
        {/* Only the title is announced, so the link's name is just the project. */}
        <span className="folder-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <span className="folder-category" aria-hidden="true">
            {project.category}
          </span>
          <span className="folder-title">{project.title}</span>
        </div>
        <span className="folder-meta" aria-hidden="true">
          <span>{project.status ?? "3 files"}</span>
          <span className="folder-open" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </span>
      </div>
    </div>
  );
}
