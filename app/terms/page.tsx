import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import LegalSection from "@/components/LegalSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions for using ${site.name}, the free Minecraft enchantment order calculator.`,
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <div className="legal">
      <PageIntro title="Terms and conditions" updated={site.updated} />
      <LegalSection title="Acceptance">
        <p>By using {site.name} you agree to these terms. If you disagree, please stop using the site.</p>
      </LegalSection>
      <LegalSection title="Use of the site">
        <p>The calculator is free for personal, non-commercial use. Do not scrape the site at a rate that harms its performance, attempt to break it, or copy it and present it as your own.</p>
      </LegalSection>
      <LegalSection title="No warranty">
        <p>The site is provided "as is". We try to keep results accurate but do not guarantee them. See the disclaimer page.</p>
      </LegalSection>
      <LegalSection title="Intellectual property">
        <p>Minecraft is a trademark of Mojang Studios. {site.name} is not affiliated with or endorsed by Mojang or Microsoft. Our own text and code belong to us.</p>
      </LegalSection>
      <LegalSection title="Changes">
        <p>We may update these terms at any time. Continued use means you accept the updated terms.</p>
      </LegalSection>
    </div>
  );
}
