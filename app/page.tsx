import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import PageIntro from "@/components/PageIntro";
import AdSlot from "@/components/AdSlot";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `Minecraft Enchantment Order Calculator | ${site.name}` },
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
        CHOOSE AN ITEM, PICK THE ENCHANTMENTS YOU WANT, AND GET THE CHEAPEST ORDER TO COMBINE THEM IN AN ANVIL.
      </PageIntro>
      <Calculator />
      <article className="guide">
        {/* <AdSlot name="top" /> */}
        <h2>HOW THE ORDER IS CALCULATED</h2>
        <p>
          EVERY ANVIL USE MAKES THE NEXT ONE MORE EXPENSIVE. AN ITEM THAT HAS BEEN THROUGH THE ANVIL
          CARRIES A PRIOR-WORK PENALTY THAT DOUBLES WITH EACH USE, AND THE PENALTY IS ADDED TO THE COST OF
          THE NEXT STEP. THIS CALCULATOR TESTS EVERY WAY OF GROUPING YOUR ENCHANTMENTS INTO BOOKS AND
          COMBINING THEM, THEN SHOWS THE ORDER WITH THE LOWEST TOTAL COST.
        </p>

        <h2>TIPS FOR LOWER COSTS</h2>
        <p>
          COMBINE BOOKS WITH EACH OTHER BEFORE ADDING THEM TO YOUR ITEM, KEEP THE ITEM ITSELF OUT OF THE ANVIL
          AS LONG AS YOU CAN, AND NEVER LET A SINGLE STEP REACH 40 LEVELS, BECAUSE THE ANVIL REFUSES IT AS
          "TOO EXPENSIVE". RESULTS HERE FOLLOW JAVA EDITION RULES; BEDROCK EDITION COSTS DIFFER SLIGHTLY.
        </p>
      </article>
      {/* <AdSlot name="content" /> */}
    </>
  );
}
