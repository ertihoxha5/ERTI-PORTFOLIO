export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  /** Width / height of `image` when it isn't 3:2, e.g. "1800 / 919". */
  imageRatio?: string;
  sourceUrl?: string;
  /** Shown instead of a source link, e.g. while the code is unpublished. */
  sourceNote?: string;
  /** Work-in-progress badge, e.g. "In progress · Thesis". */
  status?: string;
  tone: string;
  overview: string;
  problem?: string;
  approach?: string;
  role?: string;
  features?: string[];
};
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "to-my-petal",
    title: "to my petal",
    category: "AI / PLANT CARE",
    description: "AI-assisted plant care and visual journaling.",
    tags: ["FULL STACK", "MACHINE LEARNING"],
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "React Router",
      "TanStack Query",
      "Motion",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "SQLite",
      "PyTorch",
      "torchvision",
      "MobileNetV3-Large",
      "Vitest",
      "Playwright",
      "pytest",
      "PWA",
    ],
    image: "/images/projects/to-my-petal-home.webp",
    imageRatio: "1800 / 918",
    imageAlt:
      "to my petal's homepage: 'Write your plants a love letter.' beside a pink envelope with a handwritten letter to a plant and sticky care notes",
    sourceUrl: "https://github.com/ertihoxha5/to-my-petal",
    status: "Latest project",
    tone: "petal",
    overview:
      "I built to my petal to help plant owners understand possible leaf issues and keep track of their plants over time. It combines image analysis, care reminders, and a photographic journal in a warm, botanical interface.",
    features: [
      "Leaf photo analysis that can say 'inconclusive'",
      "Plant journal with dated photo comparisons",
      "Recurring reminders and source-backed care guides",
      "Installable PWA with keyboard-accessible comparisons",
    ],
  },
  {
    slug: "decisaid",
    title: "DeciSaid",
    category: "AI / DECISION INTELLIGENCE",
    description: "Turning team conversations into accountable decisions.",
    tags: ["AI PLATFORM", "FULL STACK"],
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Radix UI",
      "Framer Motion",
      "React Flow",
      "Recharts",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "pgvector",
      "Zod",
      "Anthropic/OpenAI APIs",
      "Slack API",
      "Resend",
      "Google Calendar adapter",
      "Docker",
      "Playwright",
      "ESLint",
    ],
    image: "/images/projects/decisaid-dashboard.webp",
    imageRatio: "1800 / 1179",
    imageAlt:
      "The DeciSaid dashboard: decision stats, a decision feed with owners and statuses, verbatim source grounding with audio, the decision lifecycle, the Ambiguity Radar and a dependency map",
    sourceUrl: "https://github.com/ertihoxha5/decisaid",
    status: "In progress",
    tone: "deci",
    overview:
      "DeciSaid is an AI decision-intelligence platform that transforms meeting transcripts and notes into structured, reviewable decisions. Each decision connects the original conversation to its owner, deadline, supporting evidence, dependencies, and follow-up actions.",
    features: [
      "Streamed transcript analysis into reviewable decisions",
      "Source grounding, Ambiguity Radar and confirmation flow",
      "Dependency graph across meetings with embeddings",
      "Lifecycle history, blocker resolution and risk scoring",
    ],
  },
  {
    slug: "campuslab-twin",
    title: "CampusLab Twin",
    category: "DIGITAL TWIN / ACADEMIC",
    description: "A clearer view of the spaces where learning happens.",
    tags: ["WEB APP", "DIGITAL TWIN"],
    tech: ["React", "Three.js", "Express", "MySQL", "Tailwind CSS"],
    image: "/images/projects/campuslab-twin.webp",
    imageAlt:
      "CampusLab Twin's Albanian-language homepage showing its laboratory operations platform",
    status: "In progress · Thesis",
    sourceNote: "Source code will be published soon.",
    tone: "campus",
    overview:
      "A Digital Twin prototype for monitoring and managing university laboratory infrastructure. It brings laboratory spaces, equipment, sensors, and operational information into a shared interface.",
    problem:
      "Laboratory operations involve physical spaces, equipment, maintenance, and sensor data. Understanding their relationships requires more than a list of assets.",
    approach:
      "Connect a three-dimensional representation of the laboratory with operational views. Keep each university's data separate while supporting the different people who use and maintain the space.",
    features: [
      "3D laboratory visualization with React Three Fiber",
      "University-specific workspaces and role-based access",
      "Equipment, maintenance, and sensor information",
      "Live updates using Socket.IO",
    ],
  },
  {
    slug: "fluksboard",
    title: "FluksBoard",
    category: "PRODUCTIVITY / WEB APP",
    description:
      "Making team workload visible through a capacity-aware Kanban experience.",
    tags: ["WEB APP", "PRODUCTIVITY"],
    tech: [
      "React",
      "JavaScript",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT authentication",
    ],
    image: "/images/projects/fluksboard-demo.webp",
    imageRatio: "1800 / 919",
    imageAlt:
      "FluksBoard's live Neural Load demo: a brain illustration at 15/24 NL next to task complexity, priority and deadline controls and the calculation breakdown",
    tone: "flux",
    sourceUrl: "https://github.com/ertihoxha5/FluxBoard-The-Neural-Load-Kanban",
    overview:
      "FluksBoard is a task management web application that combines Kanban boards with a visual workload indicator. It helps teams consider task complexity, priority, and deadline pressure when deciding how to distribute work.",
    role: "Frontend engineering, interaction design, and product experience.",
    features: [
      "Kanban boards with member assignment and deadlines",
      "Neural Load scoring from complexity, priority, and deadline pressure",
      "Brain heat visual with status, score, and remaining capacity",
      "A live demo that explains the calculation before sign-up",
    ],
  },
  {
    slug: "datacenter-simulator",
    title: "Data Center Simulator",
    category: "3D / INTERACTIVE LEARNING",
    description:
      "An interactive 3D learning platform that makes data center infrastructure easier to understand.",
    tags: ["3D", "SIMULATION"],
    tech: [
      "React 18",
      "TypeScript",
      "Vite",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Zustand",
      "Tailwind CSS",
      "React Router",
      "Lucide React",
    ],
    image: "/images/projects/datacenter-simulator.webp",
    imageAlt:
      "The real Data Center Simulator playground with a 3D rack layout and simulation controls",
    sourceUrl: "https://github.com/ertihoxha5/datacenter-simulator",
    tone: "data",
    overview:
      "A browser-based simulator for learning how data centers work. Users explore a 3D facility, inspect equipment, adjust operating conditions, and observe changes in simulated temperatures, power consumption, and system alerts.",
    problem:
      "Static diagrams can make it difficult to understand how power, cooling, airflow, and workload affect one another.",
    approach:
      "Let learners change the simulated environment and see the result in a 3D facility and accompanying metrics. The model is intentionally simplified for education, not production engineering calculations.",
    role: "Product engineering, simulation design, and frontend architecture.",
    features: [
      "Interactive rack and component inspection",
      "Power, cooling, and airflow overlays",
      "Guided tutorials and incident scenarios",
      "A studio for custom facility layouts",
    ],
  },
  {
    slug: "dream2world",
    title: "Dream2World",
    category: "CREATIVE / AI STORYTELLING",
    description: "Turning dreams into places to explore.",
    tags: ["CREATIVE", "AI", "3D"],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "Next.js App Router (Vinext)",
      "Vite",
      "Cloudflare Workers",
      "Supabase",
      "OpenAI API",
      "Web Audio API",
    ],
    image: "/images/projects/dream2world-home.webp",
    imageRatio: "1800 / 961",
    imageAlt:
      "Dream2World's homepage: 'Dream it. Explore it. Live it.' over a fantasy landscape of floating castles, with a dream prompt box and example prompts",
    sourceUrl: "https://github.com/ertihoxha5/dream2world",
    status: "Personal project · In progress",
    tone: "dream",
    overview:
      "Dream2World is a personal creative project that turns descriptions of dreams into imaginative worlds with landscapes, characters, stories, and places to discover. I built it for fun, to experiment with immersive web design, creative storytelling, and AI integrations.",
    features: [
      "Dream prompt with example ideas and an animated creation sequence",
      "World explorer: map, characters, symbols, story, atmosphere, interpretation",
      "Gallery, local Dream Archive and a Dream Universe of shared symbols",
      "Deterministic preview engine with optional OpenAI and Supabase",
    ],
  },
  {
    slug: "clash-of-errors",
    title: "Clash of Errors",
    category: "GAMIFIED LEARNING / FULL STACK",
    description: "Gamifying the debugging experience.",
    tags: ["FULL STACK", "GAME"],
    tech: [
      "TypeScript",
      "React 19",
      "vinext",
      "Vite",
      "CSS Modules",
      "Three.js",
      "Cloudflare Workers",
      "Cloudflare D1 (SQLite)",
      "Drizzle ORM",
      "Web Workers",
    ],
    image: "/images/projects/clash-of-errors-home.webp",
    imageRatio: "1800 / 957",
    imageAlt:
      "Clash of Errors homepage: 'Turn Debugging Into a Coding Arena.' over a dark castle, with a code duel preview between two players and a rival leaderboard",
    sourceUrl: "https://github.com/ertihoxha5/clash-of-errors",
    tone: "clash",
    overview:
      "Clash of Errors is a full-stack learning platform that turns debugging into a competitive, game-inspired experience. It brings coding challenges, timed rival battles, and arcade gameplay together through a shared account and progression system.",
    features: [
      "Find the faulty line, write against tests, audit whole modules",
      "Timed battles against NPC rivals and the Bug Hunter arcade",
      "XP, rank badges, leaderboards and unlockable rewards",
      "Server grading, sandboxed Web Workers and a reward ledger",
    ],
  },
];
