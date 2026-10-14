import type { Metadata } from "next";
import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Words } from "@/components/ui/Words";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hire Erti Hoxha or say hello — web apps, interfaces, 3D experiences, internships and collaborations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const formUrl = siteConfig.contactFormUrl;
  return (
    <section className="contact shell">
      <div className="contact-copy">
        <p className="eyebrow">
          <span className="dot dot--live" /> Replies personally
        </p>
        <h1 aria-label="Let’s build something good.">
          <Words text="Let’s build" />
          <Words text="something good." start={2} className="serif" />
        </h1>
        <p className="page-lede">
          A project, an internship, a role, or just a question — tell me a bit
          about it and I’ll get back to you.
        </p>
      </div>

      <div className="contact-cards">
        {formUrl ? (
          <a
            className="contact-card contact-card--primary"
            href={formUrl}
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            <FileText size={22} aria-hidden="true" />
            <span className="contact-card-label">Hire me</span>
            <strong>Fill out the short project form</strong>
            <span className="contact-card-cta">
              Open form <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </a>
        ) : (
          <a
            className="contact-card contact-card--primary"
            href={`mailto:${siteConfig.email}?subject=Let%E2%80%99s%20work%20together`}
            data-reveal
          >
            <FileText size={22} aria-hidden="true" />
            <span className="contact-card-label">Hire me</span>
            <strong>Tell me about your project</strong>
            <span className="contact-card-cta">
              Write an email <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </a>
        )}
        <div className="contact-card spot" data-reveal="tilt">
          <Mail size={22} aria-hidden="true" />
          <span className="contact-card-label">Email</span>
          <a href={`mailto:${siteConfig.email}`}>
            <strong>{siteConfig.email}</strong>
          </a>
          <CopyEmail email={siteConfig.email} />
        </div>
        <div className="contact-card spot" data-reveal="tilt">
          <MapPin size={22} aria-hidden="true" />
          <span className="contact-card-label">Based in</span>
          <strong>{siteConfig.location}</strong>
          <span className="contact-card-note">Open to remote work</span>
        </div>
        <div className="contact-card spot" data-reveal="tilt">
          <span className="contact-card-label">Elsewhere</span>
          <strong>Find me online</strong>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
