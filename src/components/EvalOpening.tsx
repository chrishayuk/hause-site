import { EVAL_PLAIN } from "@/data/evaluations";
import { HomeIdea } from "./HomeIdea";
import { Score } from "./Score";

/** A test in one line, with every try drawn. The full record is folded below it. */
export function EvalOpening({ id }: { id: (typeof EVAL_PLAIN)[number]["id"] }) {
  const e = EVAL_PLAIN.find(x => x.id === id)!;
  const across = e.of > 30 ? 12 : e.of > 12 ? 9 : e.of > 3 ? 6 : 3;
  return <HomeIdea first title={e.title} text={e.text} links={[["/evidence", "All five tests"]]}>
    {id === "choosing-1" ? <Score /> : <div><p className="plain-score">{e.right} of {e.of}</p>
      <svg viewBox={`0 0 ${across * 50} ${Math.ceil(e.of / across) * 50}`} className="eval-squares" role="img" aria-label={`${e.right} of ${e.of}`}>{Array.from({ length: e.of }, (_, i) => <rect key={i} x={(i % across) * 50 + 3} y={Math.floor(i / across) * 50 + 3} width={42} height={42} fill={i < e.right ? "var(--color-accent)" : "none"} stroke={i < e.right ? "var(--color-accent)" : "var(--fg)"} strokeOpacity={i < e.right ? 1 : .4} strokeWidth={2} />)}</svg>
      <p className="home-note">{e.note}</p></div>}
  </HomeIdea>;
}
