"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";
import { siteConfig } from "@/lib/data";
import { copyToClipboard } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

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
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const messageLength = watch("message")?.length ?? 0;

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Form submission:", data);
    setSubmitted(true);
    reset();
    toast.success("Message sent! I'll get back to you soon.");
  };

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

      <div className="relative mx-auto grid max-w-4xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        <motion.div variants={fadeInUp} className="relative">
          <div className="postcard-lines relative rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div
              className="postcard-stamp absolute -top-3 right-6 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-accent-muted/80"
              aria-hidden
            >
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-accent">
                EH
              </span>
              <span className="mt-0.5 font-mono text-[7px] text-muted">
                {new Date().getFullYear()}
              </span>
            </div>

            <p className="max-w-[85%] text-base leading-relaxed text-muted">
              Whether it&apos;s a freelance project, a collaboration, or an
              opportunity — I&apos;m always open to meaningful conversations.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              <span>
                Based in <strong className="font-semibold text-foreground">Pristina</strong>,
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
                    <div className="flex-1">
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
          </div>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <div className="relative">
            <div
              className="absolute -top-3 left-8 right-8 h-6 rounded-t-xl border border-b-0 border-border bg-surface"
              style={{
                clipPath: "polygon(0 100%, 8% 0, 92% 0, 100% 100%)",
              }}
              aria-hidden
            />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-accent/30 bg-accent-muted/20 p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                  >
                    <Check className="h-7 w-7" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground">
                    Message received
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted">
                    Thanks for reaching out. I&apos;ll get back to you as soon as I
                    can.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-8"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <GlowCard disableLift>
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5 p-6 sm:p-8"
                    noValidate
                  >
                    {(["name", "email"] as const).map((field) => (
                      <div key={field}>
                        <label
                          htmlFor={field}
                          className="mb-2 block text-sm font-semibold text-foreground"
                        >
                          {field === "name" ? "Name" : "Email"}
                        </label>
                        <input
                          id={field}
                          type={field === "email" ? "email" : "text"}
                          {...register(field)}
                          onFocus={() => setFocusedField(field)}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full rounded-xl border bg-surface px-4 py-3.5 text-sm text-foreground transition-all duration-200 placeholder:text-muted-foreground focus:outline-none ${
                            focusedField === field
                              ? "border-accent shadow-sm shadow-accent/10"
                              : "border-border"
                          } ${errors[field] ? "border-red-400" : ""}`}
                          placeholder={
                            field === "name" ? "Your name" : "you@example.com"
                          }
                        />
                        {errors[field] && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-1.5 text-xs text-red-500"
                            role="alert"
                          >
                            {errors[field]?.message}
                          </motion.p>
                        )}
                      </div>
                    ))}

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label
                          htmlFor="message"
                          className="text-sm font-semibold text-foreground"
                        >
                          Message
                        </label>
                        <span className="font-mono text-xs text-muted-foreground">
                          {messageLength}/500
                        </span>
                      </div>
                      <textarea
                        id="message"
                        rows={5}
                        maxLength={500}
                        {...register("message")}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full resize-none rounded-xl border bg-surface px-4 py-3.5 text-sm text-foreground transition-all duration-200 placeholder:text-muted-foreground focus:outline-none ${
                          focusedField === "message"
                            ? "border-accent shadow-sm shadow-accent/10"
                            : "border-border"
                        } ${errors.message ? "border-red-400" : ""}`}
                        placeholder="Tell me about your project..."
                      />
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-1.5 text-xs text-red-500"
                          role="alert"
                        >
                          {errors.message.message}
                        </motion.p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <motion.span
                          animate={{ opacity: [1, 0.4, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Sending...
                        </motion.span>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send message
                        </>
                      )}
                    </Button>
                  </motion.form>
                </GlowCard>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}