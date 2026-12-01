import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import LegalSection from "@/components/LegalSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} uses cookies, Google Analytics, Microsoft Clarity and Google AdSense, and what data is collected.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="legal">
      <PageIntro title="Privacy policy" updated={site.updated} />
      <LegalSection title="What we collect">
        <p>We don't ask you to create an account and we don't collect personal details. The items and enchantments you pick are processed in your browser and are not sent to us.</p>
      </LegalSection>
      <LegalSection title="Advertising">
        <p>We show ads through Google AdSense. Google and its partners may use cookies to serve ads based on your visits to this and other sites. You can manage ad personalization at <a href="https://adssettings.google.com" rel="noopener noreferrer">adssettings.google.com</a>.</p>
      </LegalSection>
    </div>
  );
}
