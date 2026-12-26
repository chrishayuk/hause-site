import type { Metadata } from "next";
import Link from "next/link";
import { formCount, formsByMode, MODES, type FormMode } from "@chrishayuk/hause/manifest";
import { formSlug } from "@/data/forms";
import { PLAIN_MODE, spoken, USE_WHEN } from "@/data/plain";
import { FormGlyph } from "@/components/FormGlyph";
import { CollectionEncounter } from "@/components/CollectionEncounter";

export const metadata: Metadata = {
  title: `${formCount()} Semantic Forms for AI Interfaces`,
  alternates: { canonical: "/forms" },
  description: `${formCount()} forms for AI interfaces, arranged as Statements, Instruments and Performances.`,
};
const modes: Record<FormMode, { title: string; href: string; description: string }> = {
  statement: { title: "Statements", href: "/statements", description: "Claims, observations, evidence and questions. Forms for the reader to read." },
  instrument: { title: "Instruments", href: "/instruments", description: "Comparisons, lenses and structures. Forms the reader can operate." },
  performance: { title: "Performances", href: "/performances", description: "Transformation, procession and magnitude. Forms that use sequence and movement." },
};
export default function FormsPage() {
  return <main className="system-story catalogue-edition">
    <header className="catalogue-intro">
      <h1>{formCount()} forms. Pick one by its job.</h1>
      <p>A form is a React component that does one thing. Read the line under each name. If it sounds like what you need, open it. Not sure? <Link href="/choosing" style={{ textDecoration: "underline" }}>Answer two questions</Link>.</p>
      <nav aria-label="Form collections">{MODES.map(mode => <a href={`#${mode}s`} key={mode}>{PLAIN_MODE[mode].title} <span>{formsByMode(mode).length}</span></a>)}</nav>
    </header>
    <details className="catalogue-demonstration"><summary>Try one of each kind</summary><CollectionEncounter/></details>
    {MODES.map(mode => <section id={`${mode}s`} key={mode} className="catalogue-group" aria-labelledby={`${mode}-title`}>
      <header><div><h2 id={`${mode}-title`}>{PLAIN_MODE[mode].title}</h2><p>{PLAIN_MODE[mode].text}</p></div><Link href={modes[mode].href}>See them all working</Link></header>
      <div className="catalogue-forms">{formsByMode(mode).map(form => <article key={form.name}>
        <FormGlyph name={form.name} className="catalogue-glyph"/>
        <h3><Link href={`/forms/${formSlug(form.name)}`}>{spoken(form.name)}</Link></h3>
        <p>{USE_WHEN[form.name]}</p>
      </article>)}</div>
    </section>)}
    <section className="catalogue-closing"><p>Found one? Setting up takes three steps.</p><Link href="/use">Set it up</Link></section>
  </main>;
}
