import type { Metadata } from "next";
import Link from "next/link";
import { Answer } from "@chrishayuk/hause/components/forms/Answer";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { breadcrumbLd } from "@chrishayuk/hause/seo";
import { PROBLEMS, PROBLEMS_IN_ORDER } from "@/data/problems";
import { FORMS } from "@/data/forms";
import { PLAIN_PROBLEM, spoken } from "@/data/plain";
import { ProblemMap } from "@/components/ProblemMap";
import { MeaningRestoration } from "@/components/MeaningRestoration";

export const metadata: Metadata = {
  title: "What AI Interfaces Get Wrong: The Problems HAUSE Answers",
  alternates: { canonical: "/problems" },
  description: "Eight recurring failures in AI interfaces, from hidden uncertainty to uncitable pages and documentation drift.",
};
export default function ProblemsPage() {
  return <main className="system-story catalogue-edition">
    <JsonLd data={breadcrumbLd([{ name: "HAUSE", url: "https://hause.design" }, { name: "The problems", url: "https://hause.design/problems" }])}/>
    <header className="catalogue-intro">
      <h1>Pages hide what they mean.</h1>
      <p>A plan is not a promise. A test is not a guess. But most pages, and nearly all pages made by AI, show them the same way. Here are eight ways that goes wrong, and which forms help.</p>
      <nav aria-label="Explore the problems"><a href="#restore-title">Try an example</a><a href="#the-failures">See all {PROBLEMS.length}</a></nav>
    </header>
    <MeaningRestoration/>
    <section id="the-failures" className="catalogue-group" aria-labelledby="failures-title">
      <header><div><h2 id="failures-title">Eight things that go wrong</h2><p>Open one to see an example and the fix.</p></div></header>
      <div className="catalogue-problems">{PROBLEMS_IN_ORDER.map(problem => <article key={problem.slug}>
        <span className="catalogue-caption">{problem.number}</span>
        <div><h3><Link href={`/problems/${problem.slug}`}>{PLAIN_PROBLEM[problem.slug].title}</Link></h3><p>{PLAIN_PROBLEM[problem.slug].text}</p><p className="catalogue-caption">What helps: {problem.answers.map(spoken).join(", ")}</p></div>
      </article>)}</div>
    </section>
    <details className="catalogue-demonstration"><summary>See which form helps with which problem</summary><ProblemMap problems={PROBLEMS_IN_ORDER.map(p => ({ slug: p.slug, number: p.number, title: p.title, answers: p.answers }))} forms={FORMS.map(f => ({ name: f.name, slug: f.slug, mode: f.mode }))}/></details>
    <details className="catalogue-demonstration"><summary>What problems does HAUSE address?</summary><Answer id="what-problems-does-hause-solve" question="What problems does HAUSE actually solve?" answer={PROBLEMS_IN_ORDER.map(p => p.title).join("; ") + ". Each chapter documents the problem and the forms used to address it."}/></details>
    <section className="catalogue-closing"><p>Ready to look at the forms?</p><Link href="/forms">See them all</Link><Link href="/use">Set it up</Link></section>
  </main>;
}
