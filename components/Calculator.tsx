"use client";
import { useMemo, useRef, useState } from "react";
import { items, enchantments, conflictWith, type EnchantMap } from "@/lib/enchantData";
import { solve, romanize } from "@/lib/solver";
import ItemGallery from "./ItemGallery";
import EnchantPicker from "./EnchantPicker";
import Results from "./Results";

const MAX_PICKS = 10;

export default function Calculator() {
  const [itemId, setItemId] = useState<string | null>(null);
  const [wanted, setWanted] = useState<EnchantMap>({});     // { enchantId: level } you want to add
  const [existing, setExisting] = useState<EnchantMap>({}); // { enchantId: level } already on the item
  const [enchanted, setEnchanted] = useState(false);
  const [uses, setUses] = useState(0);          // times the item has been through an anvil
  const nextRef = useRef<HTMLElement>(null);
  const item = items.find((i) => i.id === itemId);

  const result = useMemo(() => {
    const list = Object.entries(wanted).map(([id, level]) => ({
      name: `${enchantments[id].name} ${romanize(level)}`,
      value: level * enchantments[id].book,
    }));
    return list.length ? solve(list, enchanted ? uses : 0) : null;
  }, [wanted, enchanted, uses]);

  const chooseItem = (id: string) => {
    setItemId(id); setWanted({}); setExisting({}); setEnchanted(false); setUses(0);
    setTimeout(() => nextRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  // Drop wanted enchants that no longer make sense once the item's current enchants change.
  const prune = (w: EnchantMap, have: EnchantMap) => {
    const out: EnchantMap = {};
    for (const [id, lvl] of Object.entries(w)) {
      if (lvl > (have[id] || 0) && !conflictWith(id, have)) out[id] = lvl;
    }
    return out;
  };
  const toggleExisting = (id: string, level: number) => {
    const next = { ...existing };
    if (next[id] === level) delete next[id]; else next[id] = level;
    setExisting(next);
    setWanted((w) => prune(w, next));
  };
  const setEnchantedMode = (on: boolean) => {
    setEnchanted(on);
    if (!on) { setExisting({}); setUses(0); }
  };
  const toggleWanted = (id: string, level: number) =>
    setWanted((s) => {
      const next = { ...s };
      if (next[id] === level) delete next[id];
      else if (id in next || Object.keys(next).length < MAX_PICKS) next[id] = level;
      return next;
    });
  const wantMax = () => {
    if (!item) return;
    const next: EnchantMap = {};
    for (const id of item.enchants) {
      const max = enchantments[id].max;
      if (Object.keys(next).length < MAX_PICKS && (existing[id] || 0) < max && !conflictWith(id, { ...existing, ...next })) next[id] = max;
    }
    setWanted(next);
  };

  return (
    <div className="calc">
      <section className="panel">
        <h2><span className="num">1</span> Choose an item</h2>
        <ItemGallery selectedId={itemId} onSelect={chooseItem} />
      </section>

      {item && (
        <section className="panel" ref={nextRef}>
          <h2><span className="num">2</span> Is your {item.name.toLowerCase()} already enchanted?</h2>
          <div className="segmented" role="radiogroup" aria-label="Already enchanted">
            <button type="button" role="radio" aria-checked={!enchanted}
              className={`seg ${!enchanted ? "seg--on" : ""}`} onClick={() => setEnchantedMode(false)}>No, it's new</button>
            <button type="button" role="radio" aria-checked={enchanted}
              className={`seg ${enchanted ? "seg--on" : ""}`} onClick={() => setEnchantedMode(true)}>Yes, it has enchantments</button>
          </div>
          {enchanted && (
            <>
              <label className="field">
                Times it has been through an anvil
                <select className="uses" value={uses} onChange={(e) => setUses(Number(e.target.value))}>
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
              <p className="note">Each anvil use makes the next one more expensive. If you're not sure, check the "Repair cost" in the item's anvil tooltip: 1 = 1 use, 3 = 2 uses, 7 = 3 uses, 15 = 4 uses.</p>
              <h3>Enchantments it already has</h3>
              <EnchantPicker ids={item.enchants} selected={existing} onToggle={toggleExisting}
                onClear={() => { setExisting({}); }} />
            </>
          )}
        </section>
      )}

      {item && (
        <section className="panel">
          <h2><span className="num">3</span> Pick the enchantments you want to add</h2>
          <EnchantPicker ids={item.enchants} selected={wanted} have={existing} onToggle={toggleWanted}
            onMax={wantMax} onClear={() => setWanted({})} maxLabel="Select all at max level" />
          <p className="note">Up to {MAX_PICKS} enchantments at once.</p>
        </section>
      )}

      {item && (
        <section className="panel">
          <h2><span className="num">4</span> Follow these anvil steps</h2>
          <Results result={result} />
        </section>
      )}
    </div>
  );
}
