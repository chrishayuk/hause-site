import names from "@/data/choosing1-a.json";
import rules from "@/data/choosing1-b.json";
import keywords from "@/data/choosing1-c.json";

const ROWS = [["AI, given the names and a line about each", names], ["AI, given our full rules as well", rules], ["Keyword search, no AI", keywords]] as const;

/** CHOOSING-1, every case drawn: a filled square is a right answer. */
export function Score() {
  return <div className="home-score">{ROWS.map(([label, run]) => {
    const right = run.outcomes.map(o => o.exact), n = right.filter(Boolean).length;
    return <div key={label}><p><span>{label}</span><strong>{n} of {right.length}</strong></p>
      <svg viewBox="0 0 434 56" role="img" aria-label={`${n} right out of ${right.length}`}>{right.map((ok, i) => <rect key={i} x={(i % 31) * 14 + 1} y={Math.floor(i / 31) * 14 + 1} width={10} height={10} fill={ok ? "var(--color-accent)" : "none"} stroke={ok ? "var(--color-accent)" : "var(--fg)"} strokeOpacity={ok ? 1 : .4}/>)}</svg></div>;
  })}<p className="home-note">One square is one try. August 2026. We wrote the questions ourselves, and our full rules made no difference.</p></div>;
}
