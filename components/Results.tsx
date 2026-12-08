import AdSlot from "./AdSlot";
import type { SolveResult } from "@/lib/solver";

export default function Results({ result }: { result: SolveResult | null }) {
  if (!result) return <p className="empty">Pick at least one enchantment to see the anvil steps.</p>;
  if (result.error) return <p className="error" role="alert">{result.error}</p>;
  return (
    <div>
      <dl className="totals">
        <div><dt>Anvil steps</dt><dd>{result.steps.length}</dd></div>
        <div><dt>Total levels</dt><dd>{result.totalLevels}</dd></div>
        <div><dt>Total XP points</dt><dd>{Math.round(result.totalXp).toLocaleString()}</dd></div>
      </dl>
      <ol className="steps">
        {result.steps.map((s, i) => (
          <li key={i} className="step">
            <p className="step__action">
              <strong>{s.left}</strong> <span className="step__op">+</span> <strong>{s.right}</strong>
            </p>
            <p className="step__cost">{s.levels} levels <span>({Math.round(s.xp).toLocaleString()} XP)</span></p>
          </li>
        ))}
      </ol>
      <p className="note">
        Put the first item in the left anvil slot and the second in the right. XP is counted from level 0 for each step.
      </p>
      {/*<AdSlot name="afterResults" />*/}
    </div>
  );
}
