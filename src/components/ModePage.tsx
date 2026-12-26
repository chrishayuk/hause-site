import type { ReactNode } from "react";
import Link from "next/link";
import { Citation } from "@chrishayuk/hause/components/forms/Citation";
import { Provenance } from "@chrishayuk/hause/components/forms/Provenance";
import type { FormMode } from "@chrishayuk/hause/manifest";
import { formSlug } from "@/data/forms";
import { spoken, USE_WHEN } from "@/data/plain";
import { ROOM_PROGRAMMES } from "@/rooms/programmes";
import { RoomRecord, roomRecord } from "@/rooms/RoomParts";
import type { StudyName } from "@/studies/catalog";
import { FormGlyph } from "./FormGlyph";
import { FullDetail } from "./FullDetail";
import { HomeIdea } from "./HomeIdea";

export type Demo = { form: StudyName; title: string; text: string; show: ReactNode };

/** Three demonstrations, then a drawing of every form of this kind. */
export function ModePage({ mode, demos }: { mode: FormMode; demos: Demo[] }) {
  const shown = demos.map(d => d.form);
  return <main className="hause-home system-story catalogue-edition mode-page" data-room={mode}>
    <RoomRecord mode={mode} />
    {demos.map((d, i) => <HomeIdea key={d.form} first={i === 0} id={formSlug(d.form)} title={d.title} text={d.text} links={i === 0 ? [["#programme", "See them all"]] : [[`/forms/${formSlug(d.form)}`, `Open ${spoken(d.form)}`]]}><div className="mode-demo act-study">{d.show}</div></HomeIdea>)}
    <div id="programme">{ROOM_PROGRAMMES[mode].map(chapter => <section id={chapter.id} key={chapter.id} className="catalogue-group"><header><h2>{chapter.title}</h2></header>
      <div className="catalogue-forms">{chapter.forms.map(name => <article key={name} id={shown.includes(name) ? undefined : formSlug(name)}><FormGlyph name={name} className="catalogue-glyph" /><h3><Link href={`/forms/${formSlug(name)}`}>{spoken(name)}</Link></h3><p>{USE_WHEN[name]}</p></article>)}</div>
    </section>)}</div>
    <FullDetail label="Quote this page"><Provenance record={roomRecord(mode)} citeHref="#cite" /><Citation record={roomRecord(mode)} /></FullDetail>
  </main>;
}
