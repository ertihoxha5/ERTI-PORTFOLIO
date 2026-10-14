import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`}>
      <a
        href={siteConfig.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub (opens in new tab)"
      >
        <Github size={18} aria-hidden="true" />
      </a>
      <a
        href={siteConfig.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn (opens in new tab)"
      >
        <Linkedin size={18} aria-hidden="true" />
      </a>
      <a href={`mailto:${siteConfig.email}`} aria-label="Email Erti">
        <Mail size={18} aria-hidden="true" />
      </a>
    </div>
  );
}
