"use client";

import { useState } from "react";
import Link from "next/link";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { tick } from "@chrishayuk/hause/sound";
import { FormGlyph } from "./FormGlyph";

/** Say what you need, and see which form does it. The code is each form's real props. */
const JOBS = [
  { job: "Say what we believe", form: "Claim", slug: "claim", text: "Shows a sentence, and how sure you are of it.", code: '<Claim\n  text="Lasts around 40 hours on a charge."\n  status="OPEN"\n/>' },
  { job: "Show the proof", form: "Evidence", slug: "evidence", text: "Lists what was tested, and whether each one held up.", code: '<Evidence items={[{\n  label: "38.5 hours measured",\n  status: "SUPPORTED",\n  detail: "Two units, in a lab, in March.",\n}]} />' },
  { job: "Say we don't know", form: "Refusal", slug: "refusal", text: "Says no clearly, and gives the reason.", code: '<Refusal\n  title="“Recyclable” is not backed up."\n  lines={["evidence   none yet"]}\n  principle="So it isn’t stated as fact."\n/>' },
  { job: "Ask something open", form: "Question", slug: "question", text: "Gives an unanswered question as much room as an answer.", code: '<Question\n  status="OPEN"\n  text="Does it last as long in the cold?"\n/>' },
];

export function FormPicker() {
  const [at, setAt] = useState(0);
  const job = JOBS[at];
  return <div className="form-picker">
    <div className="home-choices" role="group" aria-label="What do you need to do?">{JOBS.map((j, i) => <button type="button" key={j.form} aria-pressed={i === at} onClick={() => { setAt(i); tick(); }}>{j.job}</button>)}</div>
    <div className="form-picker-result" aria-live="polite">
      <FormGlyph name={job.form}/>
      <div><p>Use <Link href={`/forms/${job.slug}`}>{job.form}</Link></p><span>{job.text}</span></div>
    </div>
    <CodeBlock kind="code" name={`the ${job.form} example`} code={job.code}/>
  </div>;
}
