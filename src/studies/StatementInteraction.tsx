"use client";

import { useState } from "react";
import { Claim } from "@chrishayuk/hause/components/forms/Claim";
import { Refusal } from "@chrishayuk/hause/components/forms/Refusal";
import { Statement } from "@chrishayuk/hause/components/forms/Statement";
import { StudyChoices } from "./StudyChoices";

export function StatementInteraction({ name }: { name: "Statement" | "Claim" | "Refusal" }) {
  const [selected, setSelected] = useState(name === "Statement" ? 1 : 0);
  if (name === "Statement") return <>
    <div className="statement-room" data-isolated={selected === 1}>
      <p className="statement-noise voice-system">Project overview · latest updates · resources · more information</p>
      <Statement text="Some ideas deserve a room." />
      <p className="statement-noise voice-system">Related content · getting started · explore the collection · further reading</p>
    </div>
    <StudyChoices labels={["Surrounded", "Given space"]} selected={selected} onSelect={setSelected} />
  </>;
  if (name === "Claim") {
    const states = [
      { status: "OPEN" as const, detail: "Nobody has tested it yet." },
      { status: "SUPPORTED" as const, detail: "8 of 10 people chose the quieter room." },
      { status: "REFUTED" as const, detail: "8 of 10 people chose the other room." },
    ];
    return <><div className="statement-claim" aria-live="polite"><Claim text="Listeners prefer the quieter room." status={states[selected].status} detail={states[selected].detail} /></div><StudyChoices labels={["Not tested", "It was right", "It was wrong"]} selected={selected} onSelect={setSelected} label="Illustrative evidence condition" /></>;
  }
  return <><div className="statement-refusal" aria-live="polite">{selected === 0 ? <Refusal kicker="YOU ASKED FOR AUDIO" title="We don’t have that." lines={["asked for    audio", "we have      text, a diagram"]} principle="It doesn’t make one up." /> : <div className="study-edition"><p className="voice-evidence">HERE IT IS</p><p className="voice-editorial">Some ideas deserve a room.</p></div>}</div><StudyChoices labels={["Ask for audio", "Ask for text"]} selected={selected} onSelect={setSelected} label="Requested archive format" /></>;
}
