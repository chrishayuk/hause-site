import Link from "next/link";
import type { Metadata } from "next";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { Answer } from "@chrishayuk/hause/components/forms/Answer";
import { Provenance } from "@chrishayuk/hause/components/forms/Provenance";
import { Citation } from "@chrishayuk/hause/components/forms/Citation";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { citationLd } from "@chrishayuk/hause/seo";
import { citationMeta } from "@chrishayuk/hause/cite";
import { FORM_MANIFEST, formCount, formsByMode, MODES } from "@chrishayuk/hause/manifest";
import { HAUSE_RECORD, HAUSE_HISTORY } from "@/data/citation";
import { formSlug } from "@/data/forms";
import { FormGlyph } from "@/components/FormGlyph";
import { HomeIdea } from "@/components/HomeIdea";
import { Score } from "@/components/Score";
import { SameAnswer } from "@/components/SameAnswer";
import { FormPicker } from "@/components/FormPicker";
import { ExpertField } from "@chrishayuk/hause/components/forms/ExpertField";
import { Magnitude } from "@chrishayuk/hause/components/forms/Magnitude";
import { PLAIN_MODE, spoken, USE_WHEN } from "@/data/plain";
import "./home-edition.css";

export const metadata: Metadata = {
  title: "HAUSE — Semantic forms for AI interfaces",
  description: `HAUSE gives AI interfaces ${formCount()} forms for claims, evidence, comparisons, refusals and more.`,
  other: citationMeta(HAUSE_RECORD),
};

const PLACES = [
  { form: "Statement", href: "/forms", title: "All the forms", text: "What each one is for." },
  { form: "Question", href: "/choosing", title: "Which one do I need?", text: "Answer two questions. Get a form." },
  { form: "Refusal", href: "/problems", title: "Why it exists", text: "Eight things pages get wrong." },
  { form: "Snippet", href: "/use", title: "Set it up", text: "Three steps, for React." },
  { form: "Evidence", href: "/evidence", title: "Test results", text: "What we tested, and what we haven’t." },
  { form: "Timeline", href: "/how-hause-grew", title: "Where it came from", text: "Which page needed each form." },
];
const SITES = [
  { form: "Variants", name: "VINDEX3", href: "https://vindex3.org", text: "Explains a file format for AI models." },
  { form: "Connection", name: "Knotrail", href: "https://knotrail.org", text: "Explains an engine for step-by-step calculations." },
  { form: "Film", name: "Chris Hay", href: "https://chrishayuk.com", text: "Films about AI, and the research behind them." },
];

export default function Home() {
  return <main className="system-story hause-home">
    <HomeIdea first title="Not everything is a card." text="Ask an AI for a web page and every answer comes back in the same box: facts, guesses, even “I don’t know”. HAUSE is a set of React components that look like what they mean." links={[["/use", "Set it up"], ["/forms", `See all ${formCount()}`]]}>
      <SameAnswer/>
    </HomeIdea>
    <HomeIdea title="Say what you need to do." text="Each component is called a form, and each has one job. You pick by the job, not by the shape. So can an AI: it needs only the names and a line about each." links={[["/choosing", "Find the form you need"]]}>
      <FormPicker/>
    </HomeIdea>
    <HomeIdea title="Some forms you press." text="Here, 36 shops are squares on a grid. Pick a time and see which are open. It’s quicker than reading a list." links={[["/instruments", "More forms to press"]]}>
      <ExpertField statement="Which shops are open?" totalUnits={36} scenarios={[
        { label: "Monday, 9 am", activeIndices: [0, 1, 3, 4, 6, 7, 8, 10, 12, 13, 14, 16, 18, 19, 21, 22, 23, 25, 27, 28, 30, 31, 33, 34] },
        { label: "Monday, 9 pm", activeIndices: [3, 10, 14, 21, 25, 28, 33] },
        { label: "New Year’s Day", activeIndices: [10, 28] },
      ]}/>
    </HomeIdea>
    <HomeIdea title="Some forms you watch." text="A mug, a bucket, a bath, a paddling pool. The picture zooms out each time, so you can feel how much bigger the next one is." links={[["/performances", "More forms that move"]]}>
      <Magnitude items={[
        { label: "a mug", sub: "0.3 litres", magnitude: 0.3 },
        { label: "a bucket", sub: "10 litres", magnitude: 10 },
        { label: "a bath", sub: "150 litres", magnitude: 150 },
        { label: "a paddling pool", sub: "2,000 litres", magnitude: 2000 },
      ]} note="typical sizes · area shows the amount"/>
    </HomeIdea>
    <section id="collection" className="home-collection" aria-labelledby="collection-title">
      <h2 id="collection-title">All {formCount()} forms.</h2>
      {MODES.map(mode => <div key={mode} className="home-mode">
        <h3>{PLAIN_MODE[mode].title}</h3>
        <ul>{formsByMode(mode).map(form => <li key={form.name}><Link href={`/forms/${formSlug(form.name)}`} title={`Use it when: ${USE_WHEN[form.name]}`}><FormGlyph name={form.name}/><span>{spoken(form.name)}</span></Link></li>)}</ul>
      </div>)}
    </section>
    <HomeIdea title="Can an AI pick the right one?" text="We gave an AI 124 things to show and the names of the forms. It picked the form we expected 122 times. We haven’t tested whether the finished pages are better." links={[["/evals/choosing-1", "Read the test"]]}>
      <Score/>
    </HomeIdea>
    <section className="home-collection" aria-labelledby="practice-title">
      <h2 id="practice-title">See it on a real site.</h2>
      <ul className="home-sites">{SITES.map(site => <li key={site.name}><a href={site.href}><FormGlyph name={site.form}/><strong>{site.name}</strong><span>{site.text}</span></a></li>)}</ul>
      <p className="home-note">All three are made by Chris Hay, who makes HAUSE. We don’t know of anyone else using it yet.</p>
    </section>
    <section className="home-collection" aria-labelledby="look-title">
      <h2 id="look-title">Look around.</h2>
      <ul className="home-sites home-places">{PLACES.map(place => <li key={place.href}><Link href={place.href}><FormGlyph name={place.form}/><strong>{place.title}</strong><span>{place.text}</span></Link></li>)}</ul>
    </section>
    <HomeIdea title="Try it in your project." text="It works beside the buttons, menus and boxes you already have. You need React 19 and Tailwind 4." links={[["/use", "The three steps"]]}>
      <CodeBlock kind="shell" code="npm install github:chrishayuk/hause" name="the install command"/>
    </HomeIdea>
    <details className="hause-home-record"><summary>Cite this site</summary>
      <Answer id="what-is-hause" question="What is HAUSE?" answer={`HAUSE is a semantic design system for AI-generated interfaces. Its ${FORM_MANIFEST.length} forms name communicative acts such as claims, evidence, comparisons and refusals. It works above your existing UI library, with interaction, provenance and machine-readable records carried by the forms.`}/>
      <JsonLd data={citationLd(HAUSE_RECORD)}/><Provenance record={HAUSE_RECORD} history={HAUSE_HISTORY} citeHref="#cite"/><Citation record={HAUSE_RECORD}/>
    </details>
  </main>;
}
