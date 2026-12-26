/**
 * A SMALL DRAWING FOR EVERY FORM.
 *
 * Each one draws what the form does, in line, with one part in the accent:
 * the part that carries the act. A form in the manifest without a drawing
 * fails the build, so a new form arrives with its picture.
 */
import { FORM_MANIFEST } from "@chrishayuk/hause/manifest";

const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const box = (x: number, y: number, w: number, h = w) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const tick = (x: number, y: number) => `M${x} ${y}l6 7l11 -14`;
const field = (on: number[], lit: boolean) => Array.from({ length: 28 }, (_, i) => on.includes(i) === lit ? box(12 + (i % 7) * 14, 13 + Math.floor(i / 7) * 16, 9) : "").join("");
const LIT = [9, 12, 22];

/** [the drawing, the part in the accent] on a 120 × 84 sheet. */
const ART: Record<string, [string, string]> = {
  Hero: ["M10 12H42M10 64H84M10 74H66", "M10 28H108M10 44H88"],
  Statement: [box(6, 8, 108, 68), "M20 42H100"],
  Observation: ["M34 20H110M34 35H110M34 50H110M34 65H82", "M14 14V71"],
  Claim: ["M10 50H88M10 64H64", `M10 26H78${c(102, 26, 8)}`],
  Evidence: ["M40 20H110M40 42H110M40 64H110", tick(10, 20) + tick(10, 42) + tick(10, 64)],
  Question: ["M14 78H106", "M46 26a14 14 0 1 1 20 13c-5 3 -6 6 -6 12M60 61v3"],
  Timeline: ["M22 6V13M22 23V37M22 47V61M22 71V78M42 18H108M42 42H92M42 66H102", c(22, 18, 5) + c(22, 42, 5) + c(22, 66, 5)],
  Connection: [box(6, 24, 36) + box(78, 24, 36), "M42 42H76M68 34L76 42L68 50"],
  Refusal: [c(60, 42, 32), "M37 19L83 65"],
  Excerpt: ["M44 22H108M12 42H108M12 62H76", "M14 14V28M24 14V28M96 56V70M106 56V70"],
  Answer: ["M10 14H70M24 46H96M24 60H76", box(10, 30, 100, 44)],
  Snippet: [box(8, 12, 104, 60) + "M52 54H80", "M26 30L40 42L26 54"],
  Anatomy: [box(12, 10, 52, 16) + box(12, 58, 52, 16) + "M72 18H108M72 66H108", box(12, 32, 52, 20) + "M72 42H108"],
  Decomposition: [box(8, 24, 36) + "M50 42H68M62 36L68 42L62 48", box(78, 8, 20) + box(78, 32, 20) + box(78, 56, 20)],
  ExpertField: [field(LIT, false), field(LIT, true)],
  Comparison: [box(8, 14, 104, 56) + "M20 32H46M20 46H40M74 32H100M74 46H94", "M60 6V78M54 42L48 36M54 42L48 48M66 42L72 36M66 42L72 48"],
  Variants: [box(8, 28, 28) + c(60, 42, 14), "M98 27L114 56H82Z"],
  Ladder: ["M34 6V78M86 6V78M34 66H86M34 50H86", "M34 34H86M34 18H86"],
  Agreement: ["M10 18H42M78 18H110M54 15H66M54 21H66M10 42H42M78 42H110M54 39H66M54 45H66M10 66H42", "M54 60L66 72M66 60L54 72M78 66H110"],
  Derivation: ["M10 14H110M10 32H84M10 50H60", "M10 68H36"],
  ByteMap: [box(6, 26, 18, 32) + box(24, 26, 10, 32) + box(90, 26, 24, 32), box(34, 26, 56, 32)],
  FollowReveal: [c(14, 64, 6) + c(44, 42, 6) + c(74, 52, 6) + "M19 60L39 46M50 44L68 50", c(104, 20, 7) + "M78 47L99 25"],
  Terminal: [box(8, 10, 104, 64) + "M8 25H112", "M22 38L33 47L22 56M44 57H64"],
  Gating: ["M8 42L34 12V72ZM112 42L86 12V72Z", "M46 16V68M60 28V56M74 16V68"],
  Provenance: ["M26 6H72L90 24V78H26ZM72 6V24H90M38 26H60M38 38H78", c(58, 58, 10)],
  Lens: ["M10 18H28M10 34H24M10 50H28M10 66H50M80 18H110M84 34H110M88 50H110", c(56, 36, 21) + "M71 51L92 74"],
  Citation: ["M32 10H16V74H32M88 10H104V74H88", "M40 32H80M40 46H66"],
  StagedTransition: [box(8, 26, 32) + "M50 42H53M59 42H62M68 42H71", box(80, 26, 32)],
  TextCorrection: ["M16 18V34M26 18V34M36 18V34M46 18V34M56 18V34M66 18V34", "M8 26H76M12 60H108"],
  Transformation: [box(8, 26, 32) + "M50 42H68M62 36L68 42L62 48", c(95, 42, 17)],
  Unfolding: ["M60 74L14 46M60 74L30 20M60 74L60 10", "M60 74L90 20M60 74L106 46"],
  Compilation: [box(8, 8, 16) + box(8, 34, 16) + box(8, 60, 16) + "M24 16L56 38M24 42H56M24 68L56 46", box(60, 26, 50, 32)],
  Procession: ["M4 42H14M34 42H46M74 42H86M106 42H116" + box(14, 32, 20) + box(86, 32, 20), c(60, 42, 14)],
  Magnitude: [box(10, 64, 10) + box(10, 46, 28), box(10, 8, 66)],
  Channel: ["M4 12L36 30H84L116 12M4 72L36 54H84L116 72", "M36 42H84M76 34L84 42L76 50"],
  Quantisation: ["M8 72C48 72 62 12 112 12", "M8 72H34V52H60V32H86V12H112"],
  Film: [box(8, 14, 104, 56) + "M22 14V70M98 14V70", "M50 28L74 42L50 56Z"],
};
for (const form of FORM_MANIFEST) if (!ART[form.name]) throw new Error(`${form.name} has no drawing in FormGlyph.tsx`);

export function FormGlyph({ name, className }: { name: string; className?: string }) {
  const [line, hot] = ART[name];
  return <svg viewBox="0 0 120 84" className={className} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={line} /><path d={hot} stroke="var(--color-accent)" strokeWidth={3} /></svg>;
}
