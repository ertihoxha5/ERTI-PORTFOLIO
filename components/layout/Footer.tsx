import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { RollText } from "@/components/ui/RollText";
import { FooterCta } from "./FooterCta";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="site-footer">
      <FooterCta />
      <div className="shell footer-grid">
        <nav aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              <RollText>{item.label}</RollText>
            </Link>
          ))}
        </nav>
        <SocialLinks />
        <a className="to-top" href="#top">
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Erti Hoxha</span>
        <span>{siteConfig.location}</span>
      </div>
    </footer>
  );
}
