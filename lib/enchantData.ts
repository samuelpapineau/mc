// Enchantment data for Minecraft Java Edition.
// book  = anvil cost multiplier when the enchantment comes from a book.
// group = enchantments in the same group can't be combined.
export interface Enchantment {
  name: string;
  max: number;
  book: number;
  group?: string;
}

export interface Item {
  id: string;
  name: string;
  icon: string;
  enchants: string[]; // keys of `enchantments`
}

/** { enchantId: level } */
export type EnchantMap = Record<string, number>;

export const enchantments: Record<string, Enchantment> = {
  protection:  { name: "Protection", max: 4, book: 1, group: "prot" },
  fireProt:    { name: "Fire Protection", max: 4, book: 1, group: "prot" },
  blastProt:   { name: "Blast Protection", max: 4, book: 2, group: "prot" },
  projProt:    { name: "Projectile Protection", max: 4, book: 1, group: "prot" },
  thorns:      { name: "Thorns", max: 3, book: 4 },
  respiration: { name: "Respiration", max: 3, book: 2 },
  aquaAffinity:{ name: "Aqua Affinity", max: 1, book: 2 },
  featherFall: { name: "Feather Falling", max: 4, book: 1 },
  depthStrider:{ name: "Depth Strider", max: 3, book: 2, group: "feet" },
  frostWalker: { name: "Frost Walker", max: 2, book: 2, group: "feet" },
  soulSpeed:   { name: "Soul Speed", max: 3, book: 4 },
  swiftSneak:  { name: "Swift Sneak", max: 3, book: 4 },
  binding:     { name: "Curse of Binding", max: 1, book: 4 },
  vanishing:   { name: "Curse of Vanishing", max: 1, book: 4 },
  sharpness:   { name: "Sharpness", max: 5, book: 1, group: "dmg" },
  smite:       { name: "Smite", max: 5, book: 1, group: "dmg" },
  bane:        { name: "Bane of Arthropods", max: 5, book: 1, group: "dmg" },
  density:     { name: "Density", max: 5, book: 1, group: "dmg" },
  breach:      { name: "Breach", max: 4, book: 2, group: "dmg" },
  windBurst:   { name: "Wind Burst", max: 3, book: 2 },
  knockback:   { name: "Knockback", max: 2, book: 1 },
  fireAspect:  { name: "Fire Aspect", max: 2, book: 2 },
  looting:     { name: "Looting", max: 3, book: 2 },
  sweeping:    { name: "Sweeping Edge", max: 3, book: 2 },
  efficiency:  { name: "Efficiency", max: 5, book: 1 },
  silkTouch:   { name: "Silk Touch", max: 1, book: 4, group: "ore" },
  fortune:     { name: "Fortune", max: 3, book: 2, group: "ore" },
  power:       { name: "Power", max: 5, book: 1 },
  punch:       { name: "Punch", max: 2, book: 2 },
  flame:       { name: "Flame", max: 1, book: 2 },
  infinity:    { name: "Infinity", max: 1, book: 4 },
  mending:     { name: "Mending", max: 1, book: 2 },
  unbreaking:  { name: "Unbreaking", max: 3, book: 1 },
  multishot:   { name: "Multishot", max: 1, book: 2, group: "xbow" },
  piercing:    { name: "Piercing", max: 4, book: 1, group: "xbow" },
  quickCharge: { name: "Quick Charge", max: 3, book: 1 },
  impaling:    { name: "Impaling", max: 5, book: 2 },
  riptide:     { name: "Riptide", max: 3, book: 2 },
  loyalty:     { name: "Loyalty", max: 3, book: 1 },
  channeling:  { name: "Channeling", max: 1, book: 4 },
  luckOfSea:   { name: "Luck of the Sea", max: 3, book: 2 },
  lure:        { name: "Lure", max: 3, book: 2 },
};

// Conflicts that don't fit a simple group.
const pairConflicts: Record<string, string[]> = {
  mending: ["infinity"], infinity: ["mending"],
  riptide: ["loyalty", "channeling"], loyalty: ["riptide"], channeling: ["riptide"],
};

const armor = ["unbreaking", "mending", "binding", "vanishing"];
const prot = ["protection", "fireProt", "blastProt", "projProt", "thorns"];
const tool = ["efficiency", "silkTouch", "fortune", "unbreaking", "mending"];

// Put a PNG at public/items/<id>.png. The emoji icon is the fallback if the image is missing.
export const items: Item[] = [
  { id: "helmet", name: "HELMET", icon: "⛑️", enchants: [...prot, "respiration", "aquaAffinity", ...armor] },
  { id: "chestplate", name: "CHESTPLATE", icon: "🦺", enchants: [...prot, ...armor] },
  { id: "leggings", name: "LEGGINGS", icon: "👖", enchants: [...prot, "swiftSneak", ...armor] },
  { id: "boots", name: "BOOTS", icon: "🥾", enchants: [...prot, "featherFall", "depthStrider", "frostWalker", "soulSpeed", ...armor] },
  { id: "sword", name: "SWORD", icon: "🗡️", enchants: ["sharpness", "smite", "bane", "knockback", "fireAspect", "looting", "sweeping", "unbreaking", "mending", "vanishing"] },
  { id: "axe", name: "AXE", icon: "🪓", enchants: ["sharpness", "smite", "bane", ...tool, "vanishing"] },
  { id: "pickaxe", name: "PICKAXE", icon: "⛏️", enchants: [...tool, "vanishing"] },
  { id: "shovel", name: "SHOVEL", icon: "🥄", enchants: [...tool, "vanishing"] },
  { id: "hoe", name: "HOE", icon: "🌾", enchants: [...tool, "vanishing"] },
  { id: "mace", name: "MACE", icon: "🔨", enchants: ["density", "breach", "windBurst", "smite", "bane", "fireAspect", "unbreaking", "mending", "vanishing"] },
  { id: "bow", name: "BOW", icon: "🏹", enchants: ["power", "punch", "flame", "infinity", "unbreaking", "mending", "vanishing"] },
  { id: "crossbow", name: "CROSSBOW", icon: "🎯", enchants: ["multishot", "piercing", "quickCharge", "unbreaking", "mending", "vanishing"] },
  { id: "trident", name: "TRIDENT", icon: "🔱", enchants: ["impaling", "riptide", "loyalty", "channeling", "unbreaking", "mending", "vanishing"] },
  { id: "fishing-rod", name: "FISHING ROD", icon: "🎣", enchants: ["luckOfSea", "lure", "unbreaking", "mending", "vanishing"] },
  { id: "shears", name: "SHEARS", icon: "✂️", enchants: ["efficiency", "unbreaking", "mending", "vanishing"] },
  { id: "shield", name: "SHIELD", icon: "🛡️", enchants: ["unbreaking", "mending", "vanishing"] },
  { id: "elytra", name: "ELYTRA", icon: "🪽", enchants: ["unbreaking", "mending", "binding", "vanishing"] },
];

/** Which enchantments in `pool` can't be used together with `id`. */
export function rivals(id: string, pool: string[]): string[] {
  const e = enchantments[id];
  return pool.filter(
    (o) => o !== id && ((e.group && e.group === enchantments[o].group) || (pairConflicts[id] || []).includes(o))
  );
}

/** Returns the name of a selected enchantment that clashes with `id`, or null. */
export function conflictWith(id: string, selected: EnchantMap): string | null {
  const r = rivals(id, Object.keys(selected));
  return r.length ? enchantments[r[0]].name : null;
}
