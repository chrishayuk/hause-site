import { GRAMMAR, intentFor } from "./grammar";

export const INTENT_DOORS: Record<string, { label: string; detail: string }> = {
  asserting: { label: "Say something", detail: "Make a point, answer a question or quote someone." },
  "showing-support": { label: "Back it up", detail: "Show results, scores or sources." },
  declining: { label: "Say no, or not yet", detail: "Be clear about what you can’t say or don’t know." },
  "showing-a-thing": { label: "Show how something is made", detail: "Label it, open it or let people try it." },
  "over-time": { label: "Show something changing", detail: "Compare two versions, or watch one become the other." },
  "moving-the-reader": { label: "Point to what’s next", detail: "Send people on, or show what happened when." },
};
export type SelectionQuery = { intent?: string | string[]; form?: string | string[] };
export const firstParam = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";
export function selectionState(query: SelectionQuery) {
  const requested = firstParam(query.form);
  const intent = intentFor(requested) ?? GRAMMAR.find(item => item.id === firstParam(query.intent)) ?? GRAMMAR[0];
  const act = intent.acts.find(item => item.form === requested) ?? intent.acts[0];
  return { intent, act };
}
export function selectionHref(form: string, anchor = "selection-result") {
  const intent = intentFor(form);
  if (!intent) throw new Error(`Form absent from selection grammar: ${form}`);
  return `/choosing?intent=${intent.id}&form=${encodeURIComponent(form)}#${anchor}`;
}
