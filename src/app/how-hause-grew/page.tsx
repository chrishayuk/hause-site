import { FullDetail } from "@/components/FullDetail";
import { HomeIdea } from "@/components/HomeIdea";
import { OriginsPicture } from "@/components/OriginsPicture";
import type { Metadata } from "next";
import { Statement } from "@chrishayuk/hause/components/forms/Statement";
import { Observation } from "@chrishayuk/hause/components/forms/Observation";
import { Answer } from "@chrishayuk/hause/components/forms/Answer";
import { Evidence } from "@chrishayuk/hause/components/forms/Evidence";
import { Timeline } from "@chrishayuk/hause/components/forms/Timeline";
import { Connection } from "@chrishayuk/hause/components/forms/Connection";
import { Provenance } from "@chrishayuk/hause/components/forms/Provenance";
import { Citation } from "@chrishayuk/hause/components/forms/Citation";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { breadcrumbLd, citationLd } from "@chrishayuk/hause/seo";
import { citationMeta, type CitationRecord } from "@chrishayuk/hause/cite";
import { Genealogy } from "@/components/Genealogy";
import { OriginScene } from "@/components/OriginScene";
import { FORM_MANIFEST } from "@chrishayuk/hause/manifest";
import { COUNTS, DATES, LANES, UNRECORDED, historyEntries, laneOf, marksAt } from "@/data/genealogy";
import { buildIdentifiers } from "@/data/build";

const RECORD: CitationRecord = {
	title: "How HAUSE grew",
	authors: ["Chris Hay"],
	published: "2026-08-31",
	revised: "2026-09-08",
	version: "1.1",
	url: "https://hause.design/how-hause-grew",
	publisher: "hause.design",
	kind: "article",
	abstract:
		"Before HAUSE was framed as a semantic design system for AI, HOUSE called itself a cinematic visual language for ideas, systems and explanations. This record follows that lineage and the recorded origins, dates and causes of its forms.",
	independence: "Published independently by Chris Hay.",
	about: ["design system", "provenance", "library history"],
	partOf: { title: "HAUSE — a design system for AI", url: "https://hause.design", version: "0.1.0" },
	identifiers: buildIdentifiers(),
};

export const metadata: Metadata = {
	title: "How HAUSE Grew: The Recorded Origin of Every Form",
	alternates: { canonical: "/how-hause-grew" },
	description:
		"From a cinematic visual language for exhibitions to semantic forms for AI: HAUSE's origin, every form's recorded cause, and the history still left unknown.",
	other: citationMeta(RECORD),
};

/**
 * THE CLAIM, MADE INSPECTABLE.
 *
 * The home page says no form enters the library without a real page that
 * needed it first. That is a sentence anyone can write. This page is the
 * record behind it — read from the manifest, including the parts of the
 * record that are missing.
 */
export default function HowHauseGrewPage() {
	const grid: Record<string, Record<string, ReturnType<typeof marksAt>>> = {};
	for (const lane of LANES) {
		grid[lane] = { undated: marksAt(lane, null) };
		for (const d of DATES) grid[lane][d] = marksAt(lane, d);
	}

	return (
		<main className="hause-home">
			<JsonLd data={citationLd(RECORD)} />
			<JsonLd
				data={breadcrumbLd([
					{ name: "HAUSE", url: "https://hause.design" },
					{ name: "How HAUSE grew", url: RECORD.url },
				])}
			/>

			<HomeIdea first title="Real pages needed them." text={`HAUSE began as a style for online exhibitions. When a page needed something it didn’t have, a new form was made. We have a record of where ${COUNTS.recorded} of the ${COUNTS.total} forms came from.`} links={[["/forms", "See the forms"]]}>
				<OriginsPicture />
			</HomeIdea>
			<FullDetail label="The full history, form by form">
			<Answer
				id="was-hause-designed-or-discovered"
				question="Was HAUSE designed as a taxonomy, or discovered by building?"
				answer={`Discovered — as far as the record goes, which is the honest length of the claim. Of ${COUNTS.total} forms, ${COUNTS.recorded} name the chapter they came from, and every one of those came from a real exhibition; ${COUNTS.caused} also carry the sentence describing what could not be built without them. The remaining ${COUNTS.unrecorded} predate origin recording: how they were admitted is unresolved, not proven innocent. Absence of evidence is not evidence of absence, and this page does not treat it as one.`}
			/>

			<Connection text="5 September 2026: film and publication capabilities contributed by CHRISHAYUK." links={[{href:"/publication",label:"THE NEXT CONTRIBUTION"}]}/>

			<Answer
				id="what-was-hause-before-ai"
				question="What was HAUSE before it was a design system for AI?"
				answer="The first HOUSE repository described itself as a cinematic visual language for ideas, systems and explanations — explicitly not a component library. It already held three voices, motion, Film, Comparison and FollowReveal, and its first extension rule was no generic card kit. The lineage is exhibition, cinematic composition, forms, semantic forms, then AI composition: the machine-readable act vocabulary made an earlier artistic question precise."
				cite="the first HOUSE README · repository commit 48070bd · August 2026"
			/>

			<OriginScene />
			<Statement text="The rule is one sentence. The evidence for it is recorded form by form." />

			<Genealogy lanes={LANES} dates={DATES} grid={grid} unrecorded={UNRECORDED} />

			<Observation
				label="THE ADMISSION RULE — DOCTRINE, IN THE PRESENT TENSE"
				text="Nothing enters the library without a real page that needed it first. That is the rule the library is run by today, and the manifest enforces the part it can: a form enters in the same change that adds its file, and its origin is recorded where the history is known. What a rule cannot do is reach backwards — so the evidence below is scoped to the forms whose admission was actually written down."
			/>

			<Evidence
				items={[
					{
						label: "Forms naming the chapter they came from",
						status: "SUPPORTED",
						detail: `${COUNTS.recorded} of ${COUNTS.total}, in the manifest, with a date on ${COUNTS.dated} of them and a stated cause on ${COUNTS.caused}. Every lane on the chart above is a real exhibition — a consumer that needed something the library did not have.`,
					},
					{
						label: "Forms with recorded evidence added to fill a taxonomy gap",
						status: "REFUTED",
						detail: `Zero of ${COUNTS.recorded}. Each recorded origin names a chapter that could not be built without the form — and the three modes were themselves named after the forms existed, not before.`,
					},
					{
						label: `How the ${COUNTS.unrecorded} unrecorded forms were admitted`,
						status: "OPEN",
						detail: "Unresolved, and left that way. They predate origin recording, so the manifest cannot show they came from real pages — and it cannot show they did not. Absence of evidence of taxonomy-filling is not evidence that none occurred, and this page will not spend the one to buy the other.",
					},
					{
						label: "Forms with a second exhibition behind them",
						status: "ONGOING",
						detail: `${FORM_MANIFEST.filter((f) => f.reusedBy?.length).length} of ${COUNTS.total} record a reuse — a second exhibition using the form for real work rather than exhibiting a specimen of it. Both exhibitions are by one author, which is the weakest admissible evidence of generality, and the library says so rather than counting it as proof. The test that matters is a consumer whose content has nothing to do with the one the form was born in.`,
					},
					{
						label: "Origins reconstructed to complete the record",
						status: "REFUTED",
						detail: `Zero. The ${COUNTS.unrecorded} without one are shown as having none — the manifest's own rule, which is what lets the row above stay honestly open rather than quietly closing.`,
					},
				]}
			/>

			<Timeline entries={historyEntries()} />

			<Observation
				label="WHAT THE SHAPE SAYS"
				text={`One consumer supplied most of the library: ${LANES.map((l) => `${l.toLowerCase()} (${Object.values(grid[l]).flat().length})`).join(", ")}. That is not a boast — it is the honest weakness of a young design system. A form generalises when its props stop knowing whose content they carry, and a form that has only ever served one exhibition has been tested against one kind of content. The second consumer is where a library finds out what it actually built.`}
			/>

			<Connection
				text="The catalogue this history produced, and the failures that produced it."
				links={[
					{ href: "/forms", label: "THE HOLDINGS — EVERY FORM" },
					{ href: "/problems", label: "THE PROBLEMS — WHY ANY OF THIS EXISTS" },
				]}
			/>

			<Provenance record={RECORD} citeHref="#cite" />
			<Citation
				record={RECORD}
				note="Read from the manifest at build time — including the gaps. A history that only shows what it knows is worth more than one that looks complete."
			/>
			</FullDetail>
		</main>
	);
}
