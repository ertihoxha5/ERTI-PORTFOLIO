export const siteConfig = {
  name: "Erti Hoxha",
  title: "Erti Hoxha — Frontend & Full-Stack Developer",
  description:
    "Portfolio of Erti Hoxha, a frontend and full-stack developer in Prishtina, Kosovo, building clear interfaces, interactive 3D experiences, and useful web apps.",
  url: "https://ertihoxha.com",
  email: "hi@ertihoxha.com",
  location: "Prishtina, Kosovo",
  github: "https://github.com/ertihoxha5",
  linkedin: "https://www.linkedin.com/in/erti-hoxha-0b8726281/",
  cvPath: "/cv/erti-hoxha-cv.pdf",
  /** How many projects exist in total (only the best few are shown). */
  projectCount: "30+",
  /**
   * Paste your Google Form link here (e.g. "https://forms.gle/xxxx").
   * While it is empty, every "Hire me" button falls back to the /contact page.
   */
  contactFormUrl: "",
};

/** Where every "Hire me" / "Let's talk" button points. */
export const hireLink = siteConfig.contactFormUrl
  ? { href: siteConfig.contactFormUrl, external: true }
  : { href: "/contact", external: false };
