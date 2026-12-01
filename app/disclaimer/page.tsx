import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import LegalSection from "@/components/LegalSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `${site.name} is an unofficial fan tool and is not affiliated with Mojang Studios or Microsoft. Read how to interpret its results.`,
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <div className="legal">
      <PageIntro title="Disclaimer" updated={site.updated} />
      <LegalSection title="Not affiliated">
        <p>{site.name} is an unofficial fan project. Minecraft is a trademark of Mojang Studios and Microsoft, which have not reviewed or endorsed this site.</p>
      </LegalSection>
      <LegalSection title="Accuracy">
        <p>Results follow Java Edition rules as we understand them at the time of writing. Game updates can change costs, and Bedrock Edition works differently. Always check the cost shown in your anvil before confirming.</p>
      </LegalSection>
      <LegalSection title="Liability">
        <p>We are not responsible for lost XP, items or progress that result from using this tool.</p>
      </LegalSection>
    </div>
  );
}
