import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@chrishayuk/hause/components/forms/Hero";
import { Observation } from "@chrishayuk/hause/components/forms/Observation";
import { Answer } from "@chrishayuk/hause/components/forms/Answer";
import { Refusal } from "@chrishayuk/hause/components/forms/Refusal";
import { Connection } from "@chrishayuk/hause/components/forms/Connection";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { breadcrumbLd } from "@chrishayuk/hause/seo";
import { formCount } from "@chrishayuk/hause/manifest";
import { GRAMMAR, grammarCoverage } from "@/data/grammar";
import { formSlug } from "@/data/forms";
import { FormJourney } from "@/components/FormJourney";
import type { SelectionQuery } from "@/data/selection";

export const metadata: Metadata = {
	title: "Which HAUSE Form Do I Need?",
	alternates: { canonical: "/choosing" },
	description:
		"Answer two questions about what you want to show, and get the HAUSE form for it.",
};

/**
 * THE GRAMMAR, NOT THE CATALOGUE.
 *
 * The holdings answer "what exists". This page answers the question a
 * writer — or a model — actually has, which is "what am I doing?".
 * Thirty-five forms is enough that choosing is itself the design
 * problem, and the hard part is never finding the right form: it is
 * telling two nearly-right forms apart. So every act carries the test
 * that decides it, and the neighbour it gets confused with.
 */
export default async function ChoosingPage({ searchParams }: { searchParams: Promise<SelectionQuery> }) {
	const { missing } = grammarCoverage();
	const query = await searchParams;

	return (
		<main className="system-story journey-page">
			<JsonLd
				data={breadcrumbLd([
					{ name: "HAUSE", url: "https://hause.design" },
					{ name: "Choosing a form", url: "https://hause.design/choosing" },
				])}
			/>

			<Hero
				kicker="WHICH FORM DO I NEED?"
				title="Answer two questions."
				dek="Say what you want to do, then pick the closest match. You’ll see the form working, and where to get the code."
			/>

			<FormJourney query={query} />
			<details className="grammar-reference" id="complete-grammar">
			<summary className="voice-editorial">All the rules <span className="voice-evidence">{formCount()} FORMS, IN DETAIL</span></summary>
			<Answer
				id="how-do-i-choose-a-form"
				question="How do I choose which HAUSE form to use?"
				answer={`Start from the act, not the shape. Are you asserting something, showing what holds it up, declining to assert, taking an object apart, showing something happen, or moving the reader on? Each act selects a form, and each form carries the test that tells it from its neighbour — a Claim owes evidence where a Statement carries the room; Evidence shows receipts where Agreement shows independent authorities agreeing. All ${formCount()} forms are reachable this way, or the build fails.`}
			/>

			{GRAMMAR.map((intent) => (
				<section key={intent.id} className="hause-grid py-10 sm:py-14" aria-label={intent.label}>
					<div className="col-span-12 md:col-start-2 md:col-span-10">
						<p className="voice-evidence text-xs tracking-[0.14em] uppercase mb-2 opacity-50">{intent.label}</p>
						<p className="voice-system text-sm opacity-60 max-w-2xl mb-8">{intent.line}</p>
						<div className="flex flex-col">
							{intent.acts.map((act) => (
								<div
									key={act.form}
									className="grid grid-cols-1 sm:grid-cols-[minmax(0,18rem)_1fr] gap-2 sm:gap-8 py-4 border-t"
									style={{ borderColor: "var(--color-mist)" }}
								>
									<div>
										<p className="voice-system text-base leading-snug m-0">{act.doing}</p>
										<Link
											href={`/forms/${formSlug(act.form)}`}
											className="voice-evidence text-sm mt-1 inline-block"
											style={{ color: "var(--color-accent)" }}
										>
											→ {act.form}
										</Link>
									</div>
									<div>
										<p className="voice-evidence text-[12px] sm:text-[13px] opacity-70 leading-relaxed m-0">{act.test}</p>
										{act.insteadOf?.map((n) => (
											<p key={n.form} className="voice-evidence text-[11px] opacity-40 leading-relaxed m-0 mt-1.5">
												{n.form.toUpperCase()} INSTEAD — {n.when}
											</p>
										))}
									</div>
								</div>
							))}
							<div className="border-t" style={{ borderColor: "var(--color-mist)" }} />
						</div>
					</div>
				</section>
			))}

			</details>
			<Refusal
				kicker="NOTHING FITS?"
				title="Then don’t force it."
				lines={[`We have ${formCount()} forms, and they don’t cover everything.`]}
				principle="Build what you need on your own page. If a second site needs it too, it can join HAUSE."
			/>

			{missing.length > 0 && (
				<Observation label="COVERAGE GAP" text={`The grammar does not name: ${missing.join(", ")}.`} />
			)}

			<Connection
				text="Still not sure?"
				links={[
					{ href: "/forms", label: "SEE ALL THE FORMS" },
					{ href: "/problems", label: "WHY HAUSE EXISTS" },
					{ href: "/ask", label: "ASK IN YOUR OWN WORDS" },
				]}
			/>
		</main>
	);
}
