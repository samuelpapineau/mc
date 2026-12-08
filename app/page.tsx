import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import PageIntro from "@/components/PageIntro";
import AdSlot from "@/components/AdSlot";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `Minecraft Enchantment Order Calculator` },
  description: "Free Minecraft anvil calculator. Choose any item, pick your enchantments, and get the cheapest order to combine them with the XP cost of every step.",
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "WebApplication",
  name: "Minecraft Enchantment Order Calculator", applicationCategory: "GameApplication",
  operatingSystem: "Any", description: site.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageIntro title="MINECRAFT ENCHANTMENT ORDER CALCUALTOR">
        Choose an item, pick the enchantments you want, and get the cheapest order to combine them in an anvil.
      </PageIntro>
      <br></br>
      <Calculator />
      <article className="guide">
      <br></br>
        {/* <AdSlot name="top" /> */}
        <h2>How the ordser is calculated</h2>
        <p>
          Every anvil use makes the next one more expensive. An item that has been through the anvil carries a 
          prior-work penalty that doubles with each use, and the penalty is added to the cost of the next step. 
          This calculator tests every way of grouping your enchantments into books and combining them, then shows 
          the order with the lowest total cost.
        </p>

        <h2>Tips for lower costs</h2>
        <p>
          Combine books with each other before adding them to your item, keep the item itself out of the anvil
          As long as you can, and never let a single step reach 40 levels, because the anvil refuses it as
          "Too expensive". Results here follow java edition rules; bedrock edition costs differ slightly.
        </p>
      </article>
      {/* <AdSlot name="content" /> */}
    </>
  );
}
