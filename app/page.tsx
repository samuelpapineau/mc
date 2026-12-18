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
      <PageIntro title="MINECRAFT ENCHANTMENT ORDER CALCULATOR">
        Choose an item, pick the enchantments you want, and get the cheapest order to combine them in an anvil.
      </PageIntro>
      <br></br>
      <Calculator />
      <article className="guide">
        <br></br>
        {/* <AdSlot name="top" /> */}
        <h2>How the order is calculated</h2>

        <p>Every anvil use makes the next one more expensive. An item or enchanted book that has been through an anvil carries a hidden <strong>prior-work penalty</strong> (stored internally as <code>repair_cost</code>) that grows exponentially with each operation, and the penalties of <em>both</em> the target item and the sacrifice item are added to the total XP cost of the step.</p>

        <p>When you combine two items in an anvil, the resulting item does not simply add the two work counts together. Instead, Minecraft takes the <strong>higher</strong> anvil-use count of the two input items and adds 1 to it. Because of this rule, combining items in a balanced binary tree (pairing 0-use items with 0-use items, then 1-use items with 1-use items) keeps the tree depth shallow and prevents the penalty from spiraling out of control. Conversely, adding books one by one onto a single sword or piece of armor creates a lopsided chain that rapidly pushes the cost past the 39-level Survival limit.</p>

        <p>This calculator tests every valid permutation of grouping your chosen enchantments into books and combining them. For each step, it evaluates both the <strong>base enchantment cost</strong> (determined by each enchantment's final level and item/book multiplier) and the <strong>accumulated prior-work penalties</strong>, guaranteeing you receive the exact step-by-step tree with the lowest cumulative XP level cost and the lowest peak step cost.</p>


        <h2>Tips for lower costs</h2>
        <p>
          Combine books with each other before adding them to your item, keep the item itself out of the anvil
          As long as you can, and never let a single step reach 40 levels, because the anvil refuses it as
          "Too expensive". Results here follow java edition rules; bedrock edition costs differ slightly.
        </p>

        <section id="how-it-works">
          <h2>The Anvil XP Cost Formula (Java Edition)</h2>
          <p>Whenever you place a <strong>Target</strong> item in the left anvil slot and a <strong>Sacrifice</strong> item (either a matching piece of gear or an enchanted book) in the right anvil slot, Java Edition calculates the total level cost using the following formula:</p>
          <blockquote>
            <strong>Total Step Cost</strong> = (Target Prior-Work Penalty) + (Sacrifice Prior-Work Penalty) + (Enchantment Transfer Cost) + (Repair Cost, if damaged) + (Rename Cost, if renamed)
          </blockquote>
          <p>For each compatible enchantment transferred from the sacrifice item to the target item, the game multiplies the <strong>final resulting level</strong> of that enchantment on the output item by that enchantment's specific <strong>Anvil Multiplier</strong>. Crucially, if the sacrifice is an <strong>Enchanted Book</strong>, the multiplier is cut in half (rounded down, with a minimum of 1), making books significantly cheaper to combine than merging two enchanted weapons or armor pieces directly.</p>

          <h2>Prior-Work Penalty Scaling Table</h2>
          <p>The prior-work penalty follows the exponential formula <code>2<sup>n</sup> &minus; 1</code>, where <code>n</code> is the number of prior anvil operations on that specific item:</p>
          <table>
            <thead>
              <tr>
                <th>Anvil Use Count (n)</th>
                <th>Prior-Work Penalty</th>
                <th>Survival Mode Status</th>
                <th>Typical Gear State</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>0 uses</strong></td>
                <td>+0 levels</td>
                <td>Available</td>
                <td>Freshly crafted item, villager trade book, looted book, or enchanting table output</td>
              </tr>
              <tr>
                <td><strong>1 use</strong></td>
                <td>+1 level</td>
                <td>Available</td>
                <td>Item combined once with a fresh book or repaired once</td>
              </tr>
              <tr>
                <td><strong>2 uses</strong></td>
                <td>+3 levels</td>
                <td>Available</td>
                <td>Output from combining two 1-use items</td>
              </tr>
              <tr>
                <td><strong>3 uses</strong></td>
                <td>+7 levels</td>
                <td>Available</td>
                <td>Output from combining two 2-use items (holds up to 8 fresh books cleanly)</td>
              </tr>
              <tr>
                <td><strong>4 uses</strong></td>
                <td>+15 levels</td>
                <td>Available (Caution)</td>
                <td>High penalty; expensive enchantments may begin hitting the 39-level cap</td>
              </tr>
              <tr>
                <td><strong>5 uses</strong></td>
                <td>+31 levels</td>
                <td>Near Limit</td>
                <td>Only 8 levels of headroom remain before the anvil locks the item</td>
              </tr>
              <tr>
                <td><strong>6+ uses</strong></td>
                <td>+63 levels</td>
                <td><strong>"Too Expensive!"</strong></td>
                <td>Permanently locked in Survival/Adventure mode; can only be modified in Creative</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section id="tips-lower-costs">
          <h2>Tips for god gear</h2>
          <p>Mastering Minecraft's anvil math allows you to build "god-tier" gear—such as 7-enchantment boots or 6-enchantment swords—without ever seeing the red "Too Expensive!" warning. Follow these rules whenever you enchant:</p>
          <ul>
            <li><strong>Pair books by equal anvil uses:</strong> Combine fresh (0-use) books into 1-use books first, then combine two 1-use books into a 2-use book, rather than feeding books one at a time into your main weapon or armor.</li>
            <li><strong>Keep your main item out of the anvil as long as possible:</strong> Build one or two multi-enchantment master books on the side, then apply them to your weapon or armor at the very end of the process.</li>
            <li><strong>Place the expensive item in the left (Target) slot:</strong> The anvil only charges you for the enchantments coming from the <em>right (Sacrifice)</em> slot. Always put the item or book with the higher combined enchantment cost on the left, and the cheaper item on the right.</li>
            <li><strong>Put high-multiplier enchantments near the top of the tree:</strong> Enchantments with high book multipliers—such as <em>Thorns</em> (4), <em>Soul Speed</em> (4), <em>Swift Sneak</em> (4), <em>Silk Touch</em> (4), <em>Infinity</em> (4), and <em>Channeling</em> (4)—should be combined as few times as possible. If you have an odd number of books, leave the most expensive book out of the early pairings and combine it directly with your main item near the final step.</li>
            <li><strong>Start with maximum-level books:</strong> Combining two Sharpness IV books to create Sharpness V adds an unnecessary anvil use to that book before you even begin building your sword. Whenever possible, trade with Librarian villagers or use an enchanting table to acquire max-tier books (such as Sharpness V, Efficiency V, Protection IV, and Unbreaking III) upfront.</li>
            <li><strong>Use the Enchanting Table first:</strong> Enchanting a fresh diamond or netherite item directly on an enchanting table grants 1 to 4 enchantments with <strong>zero</strong> anvil uses. You can then disenchant unwanted rolls with a grindstone or build upon a strong starting roll to save 1 to 2 anvil steps.</li>
            <li><strong>Rename your item strategically:</strong> Renaming an item in an anvil adds a flat <strong>+1 level</strong> fee (plus any existing prior-work penalty), but renaming alone does <em>not</em> increase the item's prior-work count. You can rename your gear during any combine step at no penalty increase, provided that step's total cost remains 39 levels or lower.</li>
            <li><strong>Rely on Mending instead of anvil repairs:</strong> Every time you repair an item's durability with ingots, diamonds, or a duplicate item in an anvil, it gains another prior-work penalty. Applying Mending early lets you repair gear infinitely using XP orbs without ever touching an anvil again.</li>
          </ul>
        </section>

        <section id="java-vs-bedrock">
          <h2>Java Edition vs. Bedrock Edition</h2>
          <p>Results in this calculator follow <strong>Minecraft: Java Edition</strong> rules, which is the standard benchmark for anvil planning because Java's costs are stricter. While both editions enforce the exact same <strong>39-level Survival cap</strong> and the same <code>2<sup>n</sup> &minus; 1</code> prior-work penalty scaling, the way they price enchantment transfers differs significantly:</p>
          <ul>
            <li><strong>Java Edition (Final Level Pricing):</strong> Java charges based on the <em>final resulting level</em> of every enchantment transferred from the sacrifice slot, even if the target item already has that enchantment or if the level does not increase. For example, combining a Sharpness III sword (left) with a Sharpness III sword (right) yields Sharpness IV and charges <code>4 &times; 1 = 4</code> levels for Sharpness—plus it also charges for any duplicate enchantments on the sacrifice even if they are already maxed out on the target.</li>
          </ul>
        </section>
      </article>
      {/* <AdSlot name="content" /> */}
    </>
  );
}
