import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Database,
  Github,
  Linkedin,
  Mail,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteHeader } from "@/app/site-header";
import { projects } from "@/lib/projects";
import { siteConfig, socialLinks } from "@/lib/site";
import { skills } from "@/lib/skills";

const skillGroups: SkillGroup[] = [
  { category: "Frontend", icon: Monitor },
  { category: "Backend", icon: Server },
  { category: "Database", icon: Database },
  { category: "Tools", icon: Wrench },
];

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Software Engineer",
    email: siteConfig.email,
    image: siteConfig.photoPath,
    url: siteConfig.url,
    sameAs: [siteConfig.github, siteConfig.linkedin],
    knowsAbout: skills.map((skill) => skill.name),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <SiteHeader />

      <main id="home" className="bg-background">
        <section className="border-b border-border">
          <div className="mx-auto grid min-h-[620px] w-full max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-24">
            <div>
              <p className="text-lg font-semibold text-accent">Hi, I&apos;m</p>
              <h1 className="mt-5 text-5xl font-bold leading-[1.03] text-foreground sm:text-6xl lg:text-8xl">
                Erti Hoxha
              </h1>
              <p className="mt-5 text-xl font-medium text-foreground">
                Computer Science Student &amp; Full-Stack Developer
              </p>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                I build modern, user-friendly web applications with a focus on
                clear interfaces, reliable systems, performance, and clean code.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#projects"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-[0_10px_22px_rgba(0,122,61,0.18)] transition-colors duration-200 hover:bg-foreground"
                >
                  View Projects
                  <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-accent px-6 text-sm font-semibold text-accent transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
                >
                  Contact Me
                  <Mail aria-hidden="true" size={16} />
                </a>
              </div>

              <div className="mt-9 flex items-center gap-6 text-muted">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="transition-colors duration-200 hover:text-accent"
                    aria-label={link.label}
                  >
                    <SocialIcon icon={link.icon} size={23} />
                  </a>
                ))}
              </div>
            </div>

            <figure className="relative mx-auto w-full max-w-sm sm:max-w-md lg:mr-0 lg:max-w-lg">
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-10 h-[78%] rounded-full bg-accent-muted"
              />
              <div className="relative mx-auto aspect-square w-full max-w-[20rem] rounded-full border border-accent bg-background p-2 shadow-[0_22px_60px_rgba(17,17,17,0.08)] sm:max-w-[24rem] lg:max-w-[27rem]">
                <div className="h-full w-full overflow-hidden rounded-full border-[8px] border-card bg-card">
                  <Image
                    src={siteConfig.photoPath}
                    alt={`${siteConfig.name} portrait`}
                    width={720}
                    height={720}
                    priority
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 432px"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <figcaption className="sr-only">
                Portrait of {siteConfig.name}
              </figcaption>
            </figure>
          </div>
        </section>

        <InfoSection id="about" title="About Me">
          <div className="space-y-5 text-base leading-8 text-muted">
            <p>
              I&apos;m a computer science student focused on building scalable and
              intuitive web applications. I enjoy turning ideas into real
              products and solving problems through clean, efficient code.
            </p>
            <p>
              I care about user experience, maintainable architecture, and
              practical delivery. The goal is always the same: make the product
              easier to understand and easier to improve.
            </p>
          </div>
        </InfoSection>

        <InfoSection id="skills" title="Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              const groupSkills = skills.filter(
                (skill) => skill.category === group.category,
              );

              return (
                <section
                  key={group.category}
                  className="rounded-lg border border-border bg-background p-5 shadow-[0_10px_30px_rgba(17,17,17,0.05)]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-muted text-accent">
                    <Icon aria-hidden="true" size={23} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-foreground">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm leading-5 text-muted">
                    {groupSkills.map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </InfoSection>

        <section id="projects" className="border-t border-border bg-card">
          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 className="text-3xl font-bold text-foreground">
                Featured Projects
              </h2>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-2 text-sm font-semibold text-accent transition-colors duration-200 hover:text-foreground sm:inline-flex"
              >
                View all projects
                <ArrowRight aria-hidden="true" size={15} />
              </a>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="overflow-hidden rounded-lg border border-border bg-background shadow-[0_12px_32px_rgba(17,17,17,0.06)]"
                >
                  <div className="border-b border-border bg-card p-5">
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-2 min-h-20 text-sm leading-6 text-muted">
                      {project.description}
                    </p>
                  </div>
                  <div className="p-5">
                    <ul className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-lg border border-border bg-card px-3 py-1 text-xs font-medium text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center justify-end text-sm font-semibold">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground transition-colors duration-200 hover:text-accent"
                      >
                        GitHub
                        <Github aria-hidden="true" size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-border">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-12">
            <SectionTitle>Let&apos;s Connect</SectionTitle>
            <div>
              <p className="max-w-xl text-base leading-8 text-muted">
                Have a project in mind or just want to say hi? Email me directly
                and I&apos;ll get back to you.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-6 inline-flex text-lg font-semibold text-accent transition-colors duration-200 hover:text-foreground"
              >
                {siteConfig.email}
              </a>
              <div className="mt-8 flex items-center gap-6 text-muted">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="transition-colors duration-200 hover:text-accent"
                    aria-label={link.label}
                  >
                    <SocialIcon icon={link.icon} size={21} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-border py-6 text-center text-xs text-muted">
        <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
        <a
          href="#home"
          className="absolute right-6 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors duration-200 hover:bg-foreground sm:inline-flex"
          aria-label="Back to top"
        >
          <ArrowRight aria-hidden="true" size={16} className="-rotate-90" />
        </a>
      </footer>
    </>
  );
}

function InfoSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-12">
        <SectionTitle>{title}</SectionTitle>
        {children}
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground">{children}</h2>
      <span className="mt-4 block h-0.5 w-8 bg-accent" aria-hidden="true" />
    </div>
  );
}

function SocialIcon({ icon, size = 16 }: { icon: string; size?: number }) {
  if (icon === "github") {
    return <Github aria-hidden="true" size={size} />;
  }

  if (icon === "linkedin") {
    return <Linkedin aria-hidden="true" size={size} />;
  }

  return <Mail aria-hidden="true" size={size} />;
}

interface SkillGroup {
  category: "Frontend" | "Backend" | "Database" | "Tools";
  icon: LucideIcon;
}
