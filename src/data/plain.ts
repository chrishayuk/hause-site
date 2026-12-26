/**
 * PLAIN WORDS, for someone who has never heard of HAUSE.
 *
 * The library's own line for each form is written for people who already
 * know it. These say when you would reach for it. A form without one fails
 * the build, so a new form arrives with its plain sentence.
 */
import { FORM_MANIFEST } from "@chrishayuk/hause/manifest";

export const USE_WHEN: Record<string, string> = {
  Hero: "You need a title at the top of the page.",
  Statement: "One sentence matters more than the rest.",
  Observation: "You want to point something out, without arguing about it.",
  Claim: "You believe something, and want to show how sure you are.",
  Evidence: "You have results, good and bad, to back something up.",
  Question: "You don't know the answer yet, and want to say so.",
  Timeline: "Things happened in order, and the dates matter.",
  Connection: "The page is ending, and there is somewhere to go next.",
  Refusal: "The honest answer is no, or “we can't tell you that”.",
  Excerpt: "You are quoting someone else, word for word.",
  Answer: "People ask one question a lot. Answer it first, then explain.",
  Snippet: "You want to show code, or what a program printed.",
  Anatomy: "You want to label the parts of one thing.",
  Decomposition: "You want to take one thing apart, a piece at a time.",
  ExpertField: "There are many of something, and only a few are used each time.",
  Comparison: "There are two versions, and the reader should slide between them.",
  Variants: "One thing comes in several versions, and some don't exist.",
  Ladder: "There are steps, and each must be passed before the next.",
  Agreement: "Several sources should give the same value, and you want to check.",
  Derivation: "A score starts high, and each problem brings it down.",
  ByteMap: "You want to show how much space each part of a file takes.",
  FollowReveal: "One idea leads to another, and the reader should follow the path.",
  Terminal: "The reader should type a command and see a real reply.",
  Gating: "Something is opened up, filtered, and closed again.",
  Provenance: "Readers should see when a page was published, and what changed.",
  Lens: "Beginners and experts need different amounts of detail on one page.",
  Citation: "People will want to quote your page and credit it properly.",
  StagedTransition: "One thing must leave completely before the next arrives.",
  TextCorrection: "Something was wrong, and readers should see it corrected.",
  Transformation: "One thing turns into another, and you want to show the change.",
  Unfolding: "One thing opens into its parts while the reader watches.",
  Compilation: "Many things are combined into one.",
  Procession: "One thing passes through a series of steps.",
  Magnitude: "The difference in size is hard to imagine.",
  Channel: "Only so much can get through at once.",
  Quantisation: "Exact numbers are being rounded, and you want to show what is lost.",
  Film: "A short video explains it better than words.",
};
for (const form of FORM_MANIFEST) if (!USE_WHEN[form.name]) throw new Error(`${form.name} has no plain sentence in plain.ts`);

/** "ExpertField" is a name in code. "Expert field" is a name to read. */
export const spoken = (name: string) => name === "ByteMap" ? "Byte map" : name.replace(/([a-z])([A-Z])/g, (_, a, b) => `${a} ${b.toLowerCase()}`);

export const PLAIN_MODE = {
  statement: { title: "Forms you read", text: "Plain words on the page. Nothing to press." },
  instrument: { title: "Forms you use", text: "The reader presses, drags or types to find something out." },
  performance: { title: "Forms you watch", text: "They move by themselves, then stop on a picture that still makes sense." },
} as const;

export const PLAIN_PROBLEM: Record<string, { title: string; text: string }> = {
  "everything-becomes-a-card": { title: "Everything looks the same", text: "A price, a warning and a guess all arrive in the same box." },
  "interfaces-that-cannot-refuse": { title: "It can't say no", text: "“I don't know” looks like an error message, so the page guesses instead." },
  "pages-machines-cannot-read": { title: "Only people can read it", text: "Take away the design, and a search engine or an AI finds nothing left." },
  "nothing-to-cite": { title: "You can't point to it", text: "The page changed, and nobody can say when, or what it said before." },
  "the-book-drifts-from-the-code": { title: "The guide is out of date", text: "The instructions were copied once. The product has moved on." },
  "everything-sounds-equally-certain": { title: "It all sounds equally sure", text: "A test result and a hunch are written in the same confident voice." },
  "motion-that-means-nothing": { title: "Things move for no reason", text: "Turn the animation off, and the page no longer explains itself." },
  "tutorial-or-reference-never-both": { title: "Too simple, or too detailed", text: "Beginners get lost on one page. Experts get bored on the other." },
};
