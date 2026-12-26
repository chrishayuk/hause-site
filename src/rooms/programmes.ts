import type { FormMode } from "@chrishayuk/hause/manifest";
import type { StudyName } from "@/studies/catalog";

export type RoomChapter = { id: string; title: string; forms: StudyName[] };
export const ROOM_PROGRAMMES: Record<FormMode, RoomChapter[]> = {
  performance: [
    { id: "rearrange", title: "One thing changes", forms: ["Transformation", "Unfolding", "Compilation", "StagedTransition", "TextCorrection"] },
    { id: "passage", title: "Something passes through", forms: ["Procession", "Channel"] },
    { id: "scale", title: "Size and detail", forms: ["Magnitude", "Quantisation"] },
    { id: "screening", title: "Film", forms: ["Film"] },
  ],
  instrument: [
    { id: "rearrange", title: "Two versions", forms: ["Comparison"] },
    { id: "open", title: "What’s inside", forms: ["Decomposition", "Anatomy", "Lens"] },
    { id: "select", title: "Which one", forms: ["ExpertField", "Variants", "Gating"] },
    { id: "verify", title: "Does it hold up", forms: ["Agreement", "Derivation", "Ladder", "ByteMap"] },
    { id: "trace", title: "Where it came from", forms: ["Terminal", "FollowReveal", "Provenance", "Citation"] },
  ],
  statement: [
    { id: "arrival", title: "Start the page", forms: ["Hero", "Statement"] },
    { id: "notice", title: "Say what you see and think", forms: ["Observation", "Claim"] },
    { id: "support", title: "Show how you know", forms: ["Evidence", "Question", "Refusal"] },
    { id: "resolve", title: "Answer and explain", forms: ["Answer", "Excerpt", "Timeline", "Snippet", "Connection"] },
  ],
};
export const ROOM_TITLES: Record<FormMode, string> = { performance: "Forms You Watch", instrument: "Forms You Use", statement: "Forms You Read" };
export const ROOM_DESCRIPTIONS: Record<FormMode, string> = {
  performance: "Ten HAUSE forms that move by themselves, then stop on a picture that still makes sense. Watch three, including a real film.",
  instrument: "Fifteen HAUSE forms the reader presses, drags or types into to find something out. Try three here.",
  statement: "Twelve HAUSE forms for words on a page: a claim, a question, an answer, a refusal. Try three here.",
};
