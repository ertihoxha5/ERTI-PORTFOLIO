import type {
  Certification,
  ExperienceItem,
  NavLink,
  OtherProject,
  Project,
  SocialLink,
  Stat,
} from "./types";

export const siteConfig = {
  name: "Erti Hoxha",
  title: "Erti Hoxha — Founder & Full-Stack Developer",
  description:
    "Founder of MokaFlux, full-stack developer, and Computer Science & Engineering student at UBT in Pristina, Kosovo. Building real products that solve real problems.",
  email: "ertihoxha874@gmail.com",
  location: "Pristina, Kosovo",
  tagline: "Founder · Full-Stack Developer · Student",
  github: "https://github.com/ertihoxha5",
  linkedin: "https://www.linkedin.com/in/erti-hoxha-0b8726281/",
  cvPath: "/cv/erti-hoxha-cv.pdf",
  photoPath: "/photos/erti-hoxha.png",
};

export const focusRoles = [
  {
    id: "founder",
    label: "Founder",
    emoji: "🚀",
    blurb: "Building MokaFlux — turning ambitious ideas into shipped products from Kosovo.",
  },
  {
    id: "developer",
    label: "Developer",
    emoji: "⚡",
    blurb: "Full-stack engineer crafting platforms, mobile apps, and e-commerce systems.",
  },
  {
    id: "student",
    label: "Student",
    emoji: "🎓",
    blurb: "CS&E at UBT — learning theory, applying it through real-world builds every day.",
  },
] as const;

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.github, icon: "github" },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "mail" },
];

export const stats: Stat[] = [
  { label: "Projects Built", value: "15+", icon: "layers" },
  { label: "Years Building", value: "3+", icon: "code" },
  { label: "Based in", value: "Prishtina, Kosovo", icon: "map-pin" },
  { label: "Education", value: "UBT Student", icon: "graduation-cap" },
];

export const projects: Project[] = [
  {
    id: "mokaflex",
    name: "MokaFlux",
    tagline: "Building the next generation of software products from Kosovo",
    description:
      "My founder venture — a product studio turning ambitious ideas into polished, scalable software for teams and communities.",
    tech: ["Next.js", "TypeScript", "Product Strategy", "Full-Stack"],
    gradient: "from-emerald-500/25 via-teal-500/15 to-transparent",
    accent: "#0d9668",
    featured: true,
    founder: true,
    caseStudy: {
      problem:
        "Talented developers in Kosovo often build strong individual projects but lack the structure, positioning, and product discipline to turn them into lasting ventures with real market traction.",
      solution:
        "Founded MokaFlux as a product-led studio to design, build, and ship software with startup rigor — combining engineering excellence, user-centered design, and go-to-market thinking under one roof.",
      features: [
        "End-to-end product development from concept to launch",
        "Portfolio of intelligent platforms including Fluxboard",
        "Focus on scalable architecture and clean user experiences",
        "Bridging local talent with globally competitive product standards",
        "Active founder-led development and client partnerships",
      ],
    },
  },
  {
    id: "fluxboard",
    name: "Fluxboard",
    tagline: "Intelligent workload management that prevents burnout",
    description:
      "Smart task platform with load scoring and team capacity limits — keeping teams productive without burning out.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Algorithms"],
    gradient: "from-teal-500/20 via-cyan-500/10 to-transparent",
    accent: "#14b8a6",
    featured: true,
    caseStudy: {
      problem:
        "Teams routinely overload individuals without visibility into real capacity. Traditional boards treat every task equally, masking burnout risk until deadlines slip.",
      solution:
        "Engineered a load-scoring system that weighs complexity, deadlines, and individual capacity — surfaced through a clean dashboard with team health indicators.",
      features: [
        "Smart load scoring per team member",
        "Team capacity limits with visual warnings",
        "Real-time workload analytics",
        "Role-based team management",
        "Modern, distraction-free interface",
      ],
    },
  },
  {
    id: "journeysync",
    name: "JourneySync",
    tagline: "Collaborative travel platform built for university students",
    description:
      "Community-driven travel app with trip management, group coordination, and smooth interactions designed for student life.",
    tech: ["React", "Node.js", "MongoDB", "Auth"],
    gradient: "from-sky-500/20 via-blue-500/10 to-transparent",
    accent: "#0ea5e9",
    caseStudy: {
      problem:
        "Students planning group trips juggle scattered chats, unclear itineraries, and no shared space for budgets, routes, or experiences.",
      solution:
        "Built a full-stack platform centered on trip entities with nested group features, authentication, and mobile-first interactions tailored to collaborative travel.",
      features: [
        "Trip creation and itinerary management",
        "Group collaboration with member roles",
        "User authentication and profiles",
        "Community discovery features",
        "Smooth, animated UI throughout",
      ],
    },
  },
  {
    id: "ubt-findpoint",
    name: "UBT FindPoint",
    tagline: "Lost & Found mobile app for the UBT university community",
    description:
      "Mobile application with role-based access for students, staff, and admins to report, claim, and recover lost items on campus.",
    tech: ["React Native", "Node.js", "PostgreSQL", "RBAC"],
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    accent: "#8b5cf6",
    caseStudy: {
      problem:
        "UBT lacked a structured lost-and-found system — students and staff relied on informal channels that rarely resolved cases.",
      solution:
        "Designed and built a mobile-first platform with distinct workflows per role: reporting, claim verification, and administrative oversight.",
      features: [
        "Role-based access (Student, Staff, Admin)",
        "Lost item reporting with categories",
        "Found item matching and claims",
        "Push notifications for matches",
        "Admin dashboard for oversight",
      ],
    },
  },
  {
    id: "pet-care",
    name: "Pet Care",
    tagline: "E-commerce platform for pet products and services in Pristina",
    description:
      "Full-stack marketplace for pet products and local services — built for the Pristina community with a focus on usability and trust.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    accent: "#f43f5e",
    caseStudy: {
      problem:
        "Pet owners in Pristina needed a reliable local platform to browse products, book services, and manage orders without international marketplace friction.",
      solution:
        "Delivered an end-to-end e-commerce experience with catalog browsing, cart management, checkout flow, and service booking tailored to the local market.",
      features: [
        "Product catalog with filtering",
        "Shopping cart and secure checkout",
        "Service booking system",
        "Order management dashboard",
        "Payment integration ready",
      ],
    },
  },
  {
    id: "healthqueue-kosova",
    name: "HealthQueue Kosova",
    tagline: "Digital queue management for healthcare facilities in Kosovo",
    description:
      "Queue and appointment system reducing wait times and improving patient flow for local healthcare providers.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Real-time"],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accent: "#f59e0b",
    caseStudy: {
      problem:
        "Patients in Kosovo often face long, unstructured waits at clinics and hospitals with no visibility into queue position or estimated wait times.",
      solution:
        "Built a digital queue platform with real-time position tracking, appointment scheduling, and staff dashboards to streamline patient flow.",
      features: [
        "Real-time queue position updates",
        "Appointment booking and reminders",
        "Staff dashboard for queue management",
        "Patient notification system",
        "Analytics for peak-hour planning",
      ],
    },
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "BookStack",
    description: "Digital library and book management system with search and categorization.",
    tech: ["React", "Node.js"],
  },
  {
    name: "Expenses Tracker",
    description: "Personal finance app for tracking spending, budgets, and monthly summaries.",
    tech: ["React Native", "SQLite"],
  },
  {
    name: "FortesaHome",
    description: "Real estate listing platform for properties in the Pristina region.",
    tech: ["Next.js", "PostgreSQL"],
  },
  {
    name: "NotatSync",
    description: "Note-sharing platform for students to collaborate on study materials.",
    tech: ["React", "Firebase"],
  },
  {
    name: "SmartHospital",
    description: "Hospital management system with patient records and appointment scheduling.",
    tech: ["Java", "MySQL"],
  },
  {
    name: "Cinema Ticket System",
    description: "Online ticket booking system with seat selection and payment flow.",
    tech: ["React", "Node.js"],
  },
  {
    name: "FlightBooker",
    description: "Flight search and booking interface with filter-based discovery.",
    tech: ["React", "REST APIs"],
  },
  {
    name: "TechKosova",
    description: "Freelancer marketplace concept connecting Kosovo's tech talent with opportunities.",
    tech: ["Next.js", "Tailwind"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Founder",
    company: "MokaFlux",
    period: "Apr 2026 — Present",
    type: "founder",
    description: [
      "Leading product vision, development strategy, and go-to-market for MokaFlux ventures.",
      "Building and shipping intelligent software products including Fluxboard and client solutions.",
      "Managing full product lifecycle — from requirements and design to deployment and iteration.",
      "Establishing engineering standards and design systems across all MokaFlux products.",
    ],
  },
  {
    role: "Volunteer",
    company: "Mapping the Future with STEM",
    period: "May 2026 — Present",
    type: "volunteer",
    description: [
      "Supporting STEM education initiatives for young learners in Kosovo.",
      "Contributing technical workshops and mentorship to inspire the next generation of builders.",
      "Helping bridge the gap between classroom theory and hands-on technology practice.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Tectigon Academy",
    period: "Aug 2025 — Oct 2025",
    type: "intern",
    description: [
      "Developed full-stack web applications using React, Node.js, and modern JavaScript tooling.",
      "Collaborated on production-grade projects following agile workflows and code review practices.",
      "Strengthened skills in API design, database modeling, and responsive frontend development.",
      "Earned Full Stack Programming certification upon completion.",
    ],
  },
  {
    role: "Graphic Design Intern",
    company: "Adliens Agency",
    period: "Jul 2024 — Oct 2024",
    type: "intern",
    description: [
      "Created visual assets for digital campaigns, social media, and brand identity projects.",
      "Developed a strong foundation in layout, typography, and visual communication.",
      "Collaborated with marketing teams to deliver cohesive, on-brand design deliverables.",
    ],
  },
  {
    role: "Bachelor's in Computer Science & Engineering",
    company: "UBT — University for Business and Technology",
    period: "2023 — 2026",
    type: "education",
    description: [
      "Pursuing a comprehensive CS&E degree with focus on software engineering and systems design.",
      "Building real-world projects alongside coursework to apply theory in practice.",
      "Active in Kosovo's developer community — contributing to local tech initiatives.",
    ],
  },
];

/** All certifications — do not slice or filter this list */
export const certifications: Certification[] = [
  // 2026
  { title: "Introduction to Databricks", issuer: "DataCamp", year: "2026" },
  { title: "Understanding Data Engineering", issuer: "DataCamp", year: "2026" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026" },
  // 2025
  { title: "Full Stack Programming", issuer: "Tectigon Academy", year: "2025" },
  // 2024
  { title: "DevOps Specialist", issuer: "Digital School", year: "2024" },
  { title: "React Native", issuer: "Digital School", year: "2024" },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2024" },
];