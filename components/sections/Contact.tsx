"use client";

import { motion } from "framer-motion";
import { Check, Copy, Linkedin, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";
import { siteConfig } from "@/lib/data";
import { copyToClipboard } from "@/lib/utils";

const socialItems = [
  {
    label: "Email",
    sub: siteConfig.email,
    href: null,
    icon: Mail,
    action: "copy" as const,
  },
  {
    label: "LinkedIn",
    sub: "Connect with me",
    href: siteConfig.linkedin,
    icon: Linkedin,
    action: "link" as const,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(siteConfig.email);
    if (success) {
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } else {
      toast.error("Failed to copy email");
    }
  };

  return (
    <AnimatedSection id="contact" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl"
        aria-hidden
      />

      <SectionHeading
        index="05"
        label="Contact"
        title="Let's build something great"
        description="Have a project in mind or just want to say hello? I'd love to hear from you."
        align="center"
        variant="stamp"
      />

      <div className="relative mx-auto max-w-2xl">
        <motion.div variants={fadeInUp} className="relative">
          <div className="rounded-2xl border border-border bg-card p-8 text-center sm:p-10">
            <div
              className="absolute -top-3 right-6 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-accent-muted/80"
              aria-hidden
            >
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-accent">
                EH
              </span>
              <span className="mt-0.5 font-mono text-[7px] text-muted">
                {new Date().getFullYear()}
              </span>
            </div>

            <p className="text-base leading-relaxed text-muted">
              Whether it&apos;s a freelance project, a collaboration, or an
              opportunity — I&apos;m always open to meaningful conversations.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted">
              I'm currently available for new projects and partnerships. 
              Let's create something amazing together. I typically respond 
              within 24 hours.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted">
              My expertise includes full-stack development, UI/UX design,
              and technical consulting. I've worked with startups and 
              established companies to deliver high-quality solutions.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              <span>
                Based in <strong className="font-semibold text-foreground">Prishtina</strong>,
                working with teams everywhere.
              </span>
            </div>

            <div className="mt-8 space-y-3">
              {socialItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-muted text-accent transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-xs font-medium text-muted">{item.label}</p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.sub}
                      </p>
                    </div>
                    {item.action === "copy" &&
                      (copied ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <Copy className="h-4 w-4 text-muted transition-colors group-hover:text-foreground" />
                      ))}
                  </>
                );

                if (item.action === "copy") {
                  return (
                    <button
                      key={item.label}
                      onClick={handleCopyEmail}
                      className="group flex w-full items-center gap-4 rounded-xl border border-border bg-surface/80 p-4 text-left transition-all duration-300 hover:border-accent/30 hover:shadow-sm"
                    >
                      {content}
                    </button>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-border bg-surface/80 p-4 transition-all duration-300 hover:border-accent/30 hover:shadow-sm"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted">
                <strong className="text-foreground">Prefer a quick call?</strong> Send me an email 
                and I'll schedule a time that works for you.
              </p>
              <p className="mt-2 text-xs text-muted">
                Open for: Full-time positions • Freelance projects • Technical consulting • Speaking engagements
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}