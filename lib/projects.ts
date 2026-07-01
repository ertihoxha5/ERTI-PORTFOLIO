import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "datacenter-simulator",
    name: "Datacenter simulator",
    tagline: "Interactive infrastructure simulation for capacity planning.",
    description:
      "A simulator for modeling datacenter layouts, load behavior, capacity limits, and operational tradeoffs in a clear visual workspace.",
    problem:
      "Datacenter planning can become difficult to reason about when power, space, cooling, and workload decisions are scattered across separate tools.",
    role: "Product engineering, simulation design, frontend architecture",
    tech: ["React", "TypeScript", "Three.js", "Node.js"],
    githubUrl: "https://github.com/ertihoxha5/datacenter-simulator.git",
  },
  {
    id: "petcare",
    name: "PetCare",
    tagline: "A cleaner digital flow for pet care management.",
    description:
      "A pet care platform focused on organizing profiles, appointments, services, and care information in an easy-to-use experience.",
    problem:
      "Pet owners and care providers need a simple way to keep essential pet care details accessible without adding workflow friction.",
    role: "Full-stack development, product structure, interface design",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/ertihoxha5/PetCare.git",
  },
  {
    id: "fluxboard",
    name: "Fluxboard",
    tagline: "A neural-load Kanban board for focused work.",
    description:
      "A Kanban-style productivity board designed to help organize tasks, manage workload, and keep project momentum visible.",
    problem:
      "Standard task boards often show status but do not make workload clarity and prioritization easy enough at a glance.",
    role: "Frontend engineering, interaction design, product experience",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/ertihoxha5/FluxBoard-The-Neural-Load-Kanban.git",
  },
];
