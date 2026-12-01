import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import LegalSection from "@/components/LegalSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} to report a wrong enchantment cost, suggest a feature, or ask a question.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="legal">
      <PageIntro title="Contact">Found a wrong cost or want a feature? Send us a message.</PageIntro>
      <LegalSection title="">
        <p>We usually reply within a few days. For bug reports, include the item, the enchantments and levels you picked, and the result you saw.</p>
      </LegalSection>
    </div>
  );
}
