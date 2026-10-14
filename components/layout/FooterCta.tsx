"use client";

import { usePathname } from "next/navigation";
import { HireButton } from "@/components/ui/HireButton";
import { siteConfig } from "@/lib/site";

/** The big closing call to action — skipped on /contact, which already is one. */
export function FooterCta() {
  if (usePathname() === "/contact") return null;
  return (
    <div className="shell footer-cta" data-reveal="blur">
      <p className="eyebrow">
        <span className="dot" /> Open to internships, freelance & full-time
      </p>
      <h2>
        Got an idea?
        <br />
        <em>Let’s build it.</em>
      </h2>
      <div className="footer-cta-actions">
        <HireButton />
        <a className="footer-mail" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
      </div>
    </div>
  );
}
