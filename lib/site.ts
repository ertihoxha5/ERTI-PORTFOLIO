import type { NavLink, SocialLink } from "./types";

export const siteConfig = {
  name: "Erti Hoxha",
  title: "Erti Hoxha - Software Engineer",
  description:
    "Software engineer building clear, reliable web products with React, TypeScript, Node.js, and secure backend systems.",
  url: "https://erti-hoxha.dev",
  email: "hi@ertihoxha.com",
  location: "Pristina, Kosovo",
  tagline: "Software Engineer focused on clear interfaces and reliable systems.",
  github: "https://github.com/ertihoxha5",
  linkedin: "https://www.linkedin.com/in/erti-hoxha-0b8726281/",
  cvPath: "/cv/erti-hoxha-cv.pdf",
  photoPath: "/photos/ertihoxha.jpeg",
  logoPath: "/photos/ertihoxha.jpeg",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.github, icon: "github" },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "mail" },
];
