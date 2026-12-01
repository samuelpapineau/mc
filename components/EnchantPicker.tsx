"use client";
import { enchantments, conflictWith, rivals, type EnchantMap } from "@/lib/enchantData";
import { romanize } from "@/lib/solver";

interface Props {
  ids: string[];
  selected: EnchantMap;
  have?: EnchantMap;
  onToggle: (id: string, level: number) => void;
  onMax?: () => void;
  onClear: () => void;
  maxLabel?: string;
}

// One row per enchantment. Click a level to select it, click it again to remove it.
//   selected: the levels this picker controls
//   have:     enchantments already on the item (blocks lower levels and conflicting picks)
//   maxLabel: text for the "select all" button, or null to hide it
export default function EnchantPicker({ ids, selected, have = {}, onToggle, onMax, onClear, maxLabel }: Props) {
  const anyExclusive = ids.some((id) => rivals(id, ids).length > 0);
  return (
    <div>
      <div className="toolbar">
        {maxLabel && <button type="button" className="btn btn--ghost" onClick={onMax}>{maxLabel}</button>}
        <button type="button" className="btn btn--ghost" onClick={onClear}>Clear</button>
      </div>
      {anyExclusive && (
        <p className="legend"><span className="legend__swatch" /> Yellow rows are exclusive: only one of them can be on the item.</p>
      )}
      <ul className="enchants">
        {ids.map((id) => {
          const e = enchantments[id];
          const clash = conflictWith(id, { ...have, ...selected });
          const owned = have[id] || 0;
          const maxed = owned >= e.max;
          const pickOne = rivals(id, ids).map((r) => enchantments[r].name);
          const off = Boolean(clash) || maxed;
          return (
            <li key={id} className={`enchant ${pickOne.length ? "enchant--exclusive" : ""} ${off ? "enchant--off" : ""}`}>
              <div>
                <span className="enchant__name">{e.name}</span>
                {owned > 0 && <span className="enchant__hint">{maxed ? "Already max level" : `Already has ${romanize(owned)}`}</span>}
                {clash && <span className="enchant__hint">Can't combine with {clash}</span>}
                {!clash && !owned && pickOne.length > 0 && <span className="enchant__hint">Only one of: {e.name}, {pickOne.join(", ")}</span>}
              </div>
              <div className="levels">
                {Array.from({ length: e.max }, (_, i) => i + 1).map((lvl) => (
                  <button key={lvl} type="button" disabled={off || lvl <= owned}
                    aria-pressed={selected[id] === lvl} aria-label={`${e.name} ${romanize(lvl)}`}
                    className={`level ${selected[id] === lvl ? "level--on" : ""}`}
                    onClick={() => onToggle(id, lvl)}>
                    {romanize(lvl)}
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
