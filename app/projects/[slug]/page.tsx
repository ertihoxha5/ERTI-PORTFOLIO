import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock3, Github } from "lucide-react";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { FluksBoardStory } from "@/components/case/FluksBoardStory";
import { DataCenterStory } from "@/components/case/DataCenterStory";
import { DeciSaidStory } from "@/components/case/DeciSaidStory";
import { Dream2WorldStory } from "@/components/case/Dream2WorldStory";
import { PetalStory } from "@/components/case/PetalStory";
import { ClashStory } from "@/components/case/ClashStory";
import { Folder, ProjectArt } from "@/components/projects/Folder";
import { FolderLink } from "@/components/projects/FolderOpen";
import { HireButton } from "@/components/ui/HireButton";
import { RollText } from "@/components/ui/RollText";
import { Words } from "@/components/ui/Words";
import { TagList } from "@/components/ui/TechIcon";

export const dynamicParams = false;

/** Projects with a bespoke, illustrated case study instead of the default. */
const stories = {
  fluksboard: FluksBoardStory,
  "datacenter-simulator": DataCenterStory,
  decisaid: DeciSaidStory,
  dream2world: Dream2WorldStory,
  "to-my-petal": PetalStory,
  "clash-of-errors": ClashStory,
} as const;

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  return {
    title: project?.title ?? "Project not found",
    description: project?.overview,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: project?.image
      ? {
          images: [
            {
              url: project.image,
              width: 1440,
              height: 960,
              alt: project.imageAlt,
            },
          ],
        }
      : undefined,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = portfolioProjects.findIndex((p) => p.slug === slug);
  const project = portfolioProjects[index];
  if (!project) notFound();
  const next = portfolioProjects[(index + 1) % portfolioProjects.length];
  const story = [
    { label: "The problem", text: project.problem },
    { label: "The approach", text: project.approach },
    { label: "My role", text: project.role },
  ].filter((item): item is { label: string; text: string } =>
    Boolean(item.text),
  );
  const Story = stories[project.slug as keyof typeof stories];

  return (
    <article className="case" data-tone={project.tone}>
      <header className="case-hero shell">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/projects" className="crumbs-back">
            <ArrowLeft size={15} aria-hidden="true" /> ~/projects
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.slug}</span>
        </nav>
        <p className="eyebrow">
          <span className="dot" /> {project.category}
        </p>
        <h1 aria-label={project.title}>
          <Words text={project.title} />
        </h1>
        <p className="case-lede">{project.description}</p>
        {project.status && (
          <p className="case-status">
            <span className="dot" aria-hidden="true" /> {project.status}
          </p>
        )}
        <dl className="case-meta">
          <div>
            <dt>Type</dt>
            <dd>{project.tags.join(" · ")}</dd>
          </div>
          {project.role && (
            <div>
              <dt>Role</dt>
              <dd>{project.role.replace(/\.$/, "")}</dd>
            </div>
          )}
          <div>
            <dt>Stack</dt>
            <dd>
              <TagList items={project.tech} />
            </dd>
          </div>
          {(project.sourceUrl || project.sourceNote) && (
            <div>
              <dt>Source</dt>
              <dd>
                {project.sourceUrl ? (
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                    <Github size={14} aria-hidden="true" /> GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  project.sourceNote
                )}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <figure className="case-window shell zoom-in">
        <div className="case-window-bar" aria-hidden="true">
          <span className="terminal-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="case-url">{project.slug}.local</span>
        </div>
        <div
          className="case-window-screen"
          style={{ aspectRatio: project.imageRatio }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              priority
              sizes="(max-width: 1200px) 92vw, 1160px"
            />
          ) : (
            <ProjectArt project={project} />
          )}
        </div>
        {!project.image && (
          <figcaption>Screenshots for this project are coming soon.</figcaption>
        )}
      </figure>

      {Story && <Story project={project} />}

      <section className="case-body shell">
        {!Story && (
          <>
            <div className="case-file spot" data-reveal="blur">
              <p className="file-tab">README.md</p>
              <h2>Overview</h2>
              <p className="case-overview">{project.overview}</p>
            </div>
            {story.length > 0 && (
              <div className="case-story">
                {story.map((item, i) => (
                  <div
                    key={item.label}
                    className="case-story-item"
                    data-reveal
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="case-story-num">0{i + 1}</span>
                    <h3>{item.label}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            )}
            {project.features && (
              <div className="case-file spot" data-reveal="blur">
                <p className="file-tab">features/</p>
                <h2>What’s inside</h2>
                <ul className="file-tree">
                  {project.features.map((feature, i) => (
                    <li key={feature}>
                      <span aria-hidden="true">
                        {i === project.features!.length - 1 ? "└──" : "├──"}
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
        <div className="case-actions" data-reveal="scale">
          {project.sourceUrl && (
            <a
              className="btn btn--ghost"
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} aria-hidden="true" />
              <RollText>View source</RollText>
            </a>
          )}
          {!project.sourceUrl && project.sourceNote && (
            <span className="btn btn--ghost btn--note" role="note">
              <Clock3 size={16} aria-hidden="true" />
              {project.sourceNote}
            </span>
          )}
          <HireButton label="Build something like this" />
        </div>
      </section>

      <section className="case-next shell" aria-label="Next project">
        <FolderLink
          href={`/projects/${next.slug}`}
          title={next.title}
          className="case-next-link"
        >
          <span className="eyebrow">Next folder →</span>
          <span className="case-next-title">{next.title}</span>
          <span className="case-next-folder">
            <Folder
              project={next}
              index={(index + 1) % portfolioProjects.length}
            />
          </span>
        </FolderLink>
      </section>
    </article>
  );
}
