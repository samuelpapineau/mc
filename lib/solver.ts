// Finds the cheapest anvil order. Java Edition rules:
//   step cost = (enchant level x book multiplier of the sacrificed book)
//             + prior-work penalty of both slots, where penalty = 2^uses - 1
//   a step costing 40+ levels is "Too Expensive" and impossible.
const MAX_COST = 39;
const pen = (n: number) => 2 ** n - 1;

/** An enchantment still missing from the item. value = level x book multiplier. */
export interface WantedEnchant {
  name: string;
  value: number;
}

export interface Step {
  left: string;
  right: string;
  result: string;
  levels: number;
  xp: number;
}

export interface SolveResult {
  steps: Step[];
  totalLevels: number;
  totalXp: number;
  error?: string;
}

// Table entries remember how each cheapest option was built so we can replay it as steps.
interface BookEntry { cost: number; a: number; na: number; b: number; nb: number; c: number }
interface ItemEntry { cost: number; prev: number; np: number; t: number; nb: number; c: number }

/** Total XP points between level 0 and level l. */
export function xpForLevel(l: number): number {
  if (l <= 16) return l * l + 6 * l;
  if (l <= 31) return 2.5 * l * l - 40.5 * l + 360;
  return 4.5 * l * l - 162.5 * l + 2220;
}

export const romanize = (n: number): string => ["", "I", "II", "III", "IV", "V"][n] || String(n);

/** list: the enchants still missing. startUses: anvil uses the item already has. */
export function solve(list: WantedEnchant[], startUses = 0): SolveResult {
  const k = list.length;
  const empty: SolveResult = { steps: [], totalLevels: 0, totalXp: 0 };
  if (k === 0) return empty;
  const full = (1 << k) - 1;
  const value = (m: number) => list.reduce((s, e, i) => (m & (1 << i) ? s + e.value : s), 0);
  const label = (m: number) => list.filter((_, i) => m & (1 << i)).map((e) => e.name).join(", ");
  const zero = { a: 0, na: 0, b: 0, nb: 0, c: 0 };

  // book[m][n]: cheapest way to build one book holding the enchants in mask m, after n anvil uses.
  const book: Record<string, BookEntry>[] = Array.from({ length: full + 1 }, () => ({}));
  for (let i = 0; i < k; i++) book[1 << i][0] = { cost: 0, ...zero };
  for (let m = 1; m <= full; m++) {
    if ((m & (m - 1)) === 0) continue;
    for (let a = (m - 1) & m; a > 0; a = (a - 1) & m) {
      const b = m ^ a; // b is the sacrificed (right-hand) book
      for (const na in book[a]) for (const nb in book[b]) {
        const c = value(b) + pen(+na) + pen(+nb);
        if (c > MAX_COST) continue;
        const total = book[a][na].cost + book[b][nb].cost + c;
        const n = Math.max(+na, +nb) + 1;
        if (!book[m][n] || total < book[m][n].cost) book[m][n] = { cost: total, a, na: +na, b, nb: +nb, c };
      }
    }
  }

  // item[m][n]: cheapest way to put the enchants in mask m on the item, after n anvil uses.
  const item: Record<string, ItemEntry>[] = Array.from({ length: full + 1 }, () => ({}));
  item[0][startUses] = { cost: 0, prev: 0, np: 0, t: 0, nb: 0, c: 0 }; // the item may already have been used
  for (let m = 1; m <= full; m++) {
    for (let t = m; t > 0; t = (t - 1) & m) {
      const prev = m ^ t;
      for (const np in item[prev]) for (const nb in book[t]) {
        const c = value(t) + pen(+np) + pen(+nb);
        if (c > MAX_COST) continue;
        const total = item[prev][np].cost + book[t][nb].cost + c;
        const n = Math.max(+np, +nb) + 1;
        if (!item[m][n] || total < item[m][n].cost) item[m][n] = { cost: total, prev, np: +np, t, nb: +nb, c };
      }
    }
  }
  const best = Object.entries(item[full]).sort((x, y) => x[1].cost - y[1].cost)[0];
  if (!best) {
    return { ...empty, error: "This combination is too expensive: at least one step would cost 40+ levels. Remove an enchantment or lower a level." };
  }

  // Walk the winning path and write it out as ordered steps.
  const steps: Step[] = [];
  const add = (left: string, right: string, result: string, c: number) =>
    steps.push({ left, right, result, levels: c, xp: xpForLevel(c) });
  const makeBook = (m: number, n: number): string => {
    if ((m & (m - 1)) === 0) return `Book (${label(m)})`;
    const s = book[m][n];
    const left = makeBook(s.a, s.na);
    const right = makeBook(s.b, s.nb);
    const result = `Book (${label(m)})`;
    add(left, right, result, s.c);
    return result;
  };
  const makeItem = (m: number, n: number): void => {
    if (m === 0) return;
    const s = item[m][n];
    makeItem(s.prev, s.np);
    add("Your item", makeBook(s.t, s.nb), "Your item", s.c);
  };
  makeItem(full, +best[0]);
  return {
    steps,
    totalLevels: steps.reduce((s, x) => s + x.levels, 0),
    totalXp: steps.reduce((s, x) => s + x.xp, 0),
  };
}
