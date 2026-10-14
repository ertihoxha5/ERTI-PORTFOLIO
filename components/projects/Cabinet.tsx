import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { ProjectArt } from "@/components/projects/Folder";
import { FolderLink } from "@/components/projects/FolderOpen";
import { TagList } from "@/components/ui/TechIcon";
import { ArrowSwap } from "@/components/ui/ArrowSwap";

/**
 * The projects page as a filing cabinet: full-width folders that stack on top
 * of each other as you scroll (each sticks a little lower than the last, so
 * the earlier tabs stay visible). Tabs sit at staggered positions like real
 * file dividers, and the project's papers peek out and rise on hover.
 */
export function Cabinet({ projects }: { projects: PortfolioProject[] }) {
  return (
    <ol className="cabinet shell" aria-label="All projects">
      {projects.map((project, i) => (
        <li
          key={project.slug}
          className="cabinet-item"
          data-tone={project.tone}
          style={{ "--i": i, "--n": projects.length } as React.CSSProperties}
        >
          <FolderLink
            href={`/projects/${project.slug}`}
            title={project.title}
            className="cabinet-folder"
          >
            <span className="cabinet-tab">
              <span className="cabinet-num">{String(i + 1).padStart(2, "0")}</span>
              {project.slug}/
            </span>
            <div className="cabinet-body" data-folder>
              <div className="cabinet-info">
                <p className="cabinet-cat">{project.category}</p>
                <h2 className="cabinet-title">{project.title}</h2>
                <p className="cabinet-desc">{project.description}</p>
                <TagList items={project.tech.slice(0, 4)} />
                <span className="cabinet-open">
                  Open folder
                  <ArrowSwap />
                </span>
              </div>
              <div className="cabinet-papers" aria-hidden="true">
                <div className="cabinet-paper cabinet-paper--note">
                  <span className="file-name">README.md</span>
                  <strong># {project.title}</strong>
                  <p>{project.overview}</p>
                </div>
                <div className="cabinet-paper cabinet-paper--shot">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 80vw, 520px"
                    />
                  ) : (
                    <ProjectArt project={project} />
                  )}
                </div>
              </div>
            </div>
          </FolderLink>
        </li>
      ))}
    </ol>
  );
}
