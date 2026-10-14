import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SiteMotion } from "@/components/layout/SiteMotion";
import { TerminalProvider } from "@/components/terminal/TerminalProvider";
import { FolderOpenProvider } from "@/components/projects/FolderOpen";
import { Intro } from "@/components/motion/Intro";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;
// Text uses the system's Arial and Times New Roman (see globals.css), so only
// the terminal's monospace font is downloaded.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F0E12",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Erti Hoxha",
    "Frontend Developer",
    "Full-Stack Developer",
    "Prishtina",
    "Kosovo",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={mono.variable}
      // Lets Next.js skip smooth scrolling during route changes (instant page swaps).
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Reveal animations only hide content once JS is known to be running.
            The intro is switched on here, before first paint, so the page never
            flashes; a 7s failsafe removes it if the app's JS never loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');" +
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){" +
              "d.classList.add('intro-active');" +
              "setTimeout(function(){d.classList.remove('intro-active')},7000)}",
          }}
        />
      </head>
      <body id="top">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: siteConfig.name,
              url: siteConfig.url,
              jobTitle: "Frontend & Full-Stack Developer",
              image: `${siteConfig.url}/photos/erti-portrait.webp`,
              sameAs: [siteConfig.github, siteConfig.linkedin],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <div className="scroll-progress" aria-hidden="true" />
        {/* Grape layer that fades in behind the Philosophy section (set in SiteMotion). */}
        <div className="scroll-wash" aria-hidden="true" />
        <Intro />
        <TerminalProvider>
          <FolderOpenProvider>
            <SiteMotion />
            <Header />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </FolderOpenProvider>
        </TerminalProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
