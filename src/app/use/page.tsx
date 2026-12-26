import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { Claim } from "@chrishayuk/hause/components/forms/Claim";
import { Observation } from "@chrishayuk/hause/components/forms/Observation";
import { Snippet } from "@chrishayuk/hause/components/forms/Snippet";
import "../use-edition.css";

export const metadata: Metadata = {
	title: "Set Up HAUSE in Three Steps",
	alternates: { canonical: "/use" },
	description: "Install HAUSE, turn it on, and show your first form in a Next.js project.",
};

/** The steps here are the ones a new create-next-app project needs in order to build. */
const CONFIG = `transpilePackages: ["@chrishayuk/hause"],`;
const STYLES = `@import "tailwindcss";
@import "@chrishayuk/hause/tokens.css";
@source "../../node_modules/@chrishayuk/hause";`;
const PAGE = `import { Claim } from "@chrishayuk/hause/components/forms/Claim";

export default function Page() {
  return (
    <main>
      <Claim text="Lasts around 40 hours on a charge." status="OPEN" />
    </main>
  );
}`;

export default function UsePage() {
	return (
		<main className="system-story use-page">
			<header>
				<h1>Three steps.</h1>
				<p>You need a Next.js project with React 19 and Tailwind 4. Don’t have one? Run <code>npx create-next-app@latest</code> and say yes to Tailwind.</p>
			</header>
			<ol>
				<li>
					<div><h2>Install it</h2><p>Type this in your project’s folder.</p></div>
					<CodeBlock kind="shell" code="npm install github:chrishayuk/hause" name="the install command" />
				</li>
				<li>
					<div><h2>Turn it on</h2><p>Add this line inside the settings in <code>next.config.ts</code>.</p></div>
					<CodeBlock kind="code" code={CONFIG} name="the Next.js setting" />
					<div><p>Then open <code>src/app/globals.css</code>. In a new project, replace everything in it with this. In an existing one, add the last two lines under your Tailwind import.</p></div>
					<CodeBlock kind="code" code={STYLES} name="the styles" />
				</li>
				<li>
					<div><h2>Show your first form</h2><p>Put this in <code>src/app/page.tsx</code>, then run <code>npm run dev</code>.</p></div>
					<CodeBlock kind="code" code={PAGE} name="the first page" />
					<p className="use-result-label">You get this:</p>
					<div className="use-result"><Claim text="Lasts around 40 hours on a charge." status="OPEN" /></div>
				</li>
			</ol>
			<section>
				<h2>That’s it. What next?</h2>
				<ul>
					<li><Link href="/forms">Pick another form</Link></li>
					<li><Link href="/choosing">Find out which form you need</Link></li>
				</ul>
			</section>
			<details>
				<summary>Extras: search engines, citations, and light or dark</summary>
			<Snippet
				label="HELP SEARCH ENGINES AND AI READ THE PAGE"
				code={`import { Answer } from "@chrishayuk/hause/components/forms/Answer";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { techArticleLd, definedTermLd } from "@chrishayuk/hause/seo";

// The question, asked the way people ask it — a real heading, a
// lift-able answer, a citable anchor. The designed heading above it
// stays exactly as designed.
<Answer
  id="what-is-the-claim"
  question="What is the claim, plainly?"
  answer="Forty to a hundred words a reader — or a machine — can lift whole."
/>

// Structured data projected from records the page already holds,
// so the crawlable answer can never drift from the rendered one.
<JsonLd data={techArticleLd({ headline, description, url, siteUrl, siteName })} />`}
			/>

			<Snippet
				label="LET PEOPLE CITE THE PAGE"
				code={`import { Provenance } from "@chrishayuk/hause/components/forms/Provenance";
import { Citation } from "@chrishayuk/hause/components/forms/Citation";
import { citationMeta, type CitationRecord } from "@chrishayuk/hause/cite";
import { citationLd } from "@chrishayuk/hause/seo";

// The site holds the record. The library holds the forms, the
// formatters and the machine surfaces.
const NOTE: CitationRecord = {
  title: "Precision maps",
  authors: ["Chris Hay"],
  published: "2026-08-31",   // FIRST published. A revision sets revised.
  version: "1.0",
  url: "https://example.org/research/precision-maps",
  publisher: "Example",
  kind: "research-note",
  // doi: absent until one is actually registered.
};

export const metadata = { other: citationMeta(NOTE) };   // the head

<JsonLd data={citationLd(NOTE)} />                        {/* the graph */}
<Provenance record={NOTE} citeHref="#cite" history={[    /* the page  */
  { date: "2026-08-31", text: "Published." },
]} />
<Citation record={NOTE} />                                {/* the export */}`}
				aside="Provenance rests as one line and expands to the record; Citation renders the reference plain-first, then BibTeX, APA and CSL-JSON."
			/>

			<Observation
				label="ABOUT DATES AND VERSIONS"
				text="“Published” is the day a page first appeared, and it never changes. If you revise the page, add a revised date. If you change what it says, give it a new version. Only add a DOI once you have registered one."
			/>

			<Observation
				label="A QUICK CHECK"
				text="Copy only the text of your page. Does it still answer the question? If not, something important is hidden in the design or the animation."
			/>

            <Snippet label="START IN LIGHT OR DARK" code={`import { modeScript } from "@chrishayuk/hause/mode";
import { ModeToggle } from "@chrishayuk/hause/components/ModeToggle";

// The HTML default, script and control must agree.
<html data-mode="dark" suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{ __html: modeScript("dark") }} /></head>
  <body><ModeToggle defaultMode="dark" />{children}</body>
</html>`} aside="Use the same word, dark or light, in all three places. If a visitor switches, their choice is remembered. If TypeScript complains about .ts imports, turn on allowImportingTsExtensions."/>
			</details>
		</main>
	);
}
