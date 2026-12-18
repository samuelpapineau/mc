// Site-wide settings. Edit here and every page updates.
export const site = {
  name: "MC MASTERS",
  tagline: "Minecraft enchantment order calculator",
  description:
    "Pick a Minecraft item and the enchantments you want. Get the cheapest anvil order, the XP level for each step, and the total XP needed. Java Edition.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "hello@your-domain.com", // shown on the contact page
  updated: "December 1, 2026", // shown on legal pages
};

export const nav = [
  { href: "/", label: "Calculator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/best-enchants", label: "Best Enchants" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export const ids = {
  ga: process.env.NEXT_PUBLIC_GA_ID,
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID,
  adsense: process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
};
