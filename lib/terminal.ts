import { portfolioProjects } from "./portfolio-projects";

export type TerminalLine =
  | { kind: "cmd"; cwd: string; text: string }
  | { kind: "out"; text: string; tone?: "ok" | "dim" | "accent" };

export interface TerminalScript {
  title: string;
  lines: TerminalLine[];
}

const listing = portfolioProjects.map((p) => `${p.slug}/`).join("  ");

/** `cd` into the projects folder and list it. */
export function listScript(): TerminalScript {
  return {
    title: "~/projects",
    lines: [
      { kind: "cmd", cwd: "~", text: "cd projects" },
      { kind: "cmd", cwd: "~/projects", text: "ls" },
      { kind: "out", text: listing, tone: "accent" },
      {
        kind: "out",
        text: `${portfolioProjects.length} folders · ready`,
        tone: "ok",
      },
    ],
  };
}

/**
 * Open one project. From the home page the script first walks into the
 * projects folder; from the projects page it opens the folder directly.
 */
export function projectScript(
  slug: string,
  from: "home" | "projects" = "projects",
): TerminalScript {
  const project = portfolioProjects.find((p) => p.slug === slug);
  const files = [
    "README.md",
    project?.image ? "preview.webp" : "preview.sketch",
    "stack.json",
  ];
  const open: TerminalLine[] = [
    { kind: "cmd", cwd: "~/projects", text: `open ${slug}/` },
    { kind: "out", text: files.join("  "), tone: "dim" },
    { kind: "out", text: `✓ ${project?.title ?? slug} mounted`, tone: "ok" },
  ];
  return {
    title: `~/projects/${slug}`,
    lines:
      from === "home"
        ? [
            { kind: "cmd", cwd: "~", text: "cd projects" },
            { kind: "out", text: listing, tone: "accent" },
            ...open,
          ]
        : open,
  };
}
