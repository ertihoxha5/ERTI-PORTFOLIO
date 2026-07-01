export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  role: string;
  tech: string[];
  githubUrl: string;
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
