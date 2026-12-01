import Link from "next/link";
import { site, footerLinks } from "@/config/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__note">
          © {new Date().getFullYear()} {site.name}. Not affiliated with Mojang Studios or Microsoft.
        </p>
        <nav aria-label="Footer" className="footer__nav">
          {footerLinks.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
