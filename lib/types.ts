export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  gradient: string;
  accent: string;
  featured?: boolean;
  founder?: boolean;
  /** Add screenshot path here later, e.g. "/projects/mokaflex.png" */
  image?: string;
  caseStudy: {
    problem: string;
    solution: string;
    features: string[];
  };
}

export interface OtherProject {
  name: string;
  description: string;
  tech: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string[];
  type: "founder" | "volunteer" | "intern" | "education";
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}