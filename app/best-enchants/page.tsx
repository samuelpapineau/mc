import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import LegalSection from "@/components/LegalSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Best Enchants",
  description: `Learn what ${site.name} does, how the anvil costs are calculated, and why we built a free Minecraft enchantment order tool.`,
  alternates: { canonical: "/about" },
};

export default function BestEnchants() {
  return (
    <div className="legal">
      <PageIntro title="About">A free tool for planning Minecraft anvil enchanting without wasting XP.</PageIntro>
      <LegalSection title="What it does">
        <p>{site.name} takes the item and enchantments you want and works out the cheapest order to combine them. It shows the XP levels and points for every anvil step.</p>
      </LegalSection>
      <LegalSection title="How it works">
        <p>The calculator uses the Java Edition anvil rules: enchantment level times book multiplier, plus a prior-work penalty that doubles each time an item or book is used in an anvil. Any step costing 40 or more levels is treated as impossible.</p>
      </LegalSection>
      <LegalSection title="Who we are">
        <p>We are Minecraft players who got tired of seeing "Too Expensive". The site is free and supported by advertising. Questions or corrections are welcome on the contact page.</p>
      </LegalSection>
    </div>
  );
}
