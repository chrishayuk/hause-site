import type { Metadata } from "next";
import type { FormMode } from "@chrishayuk/hause/manifest";
import type { CitationRecord } from "@chrishayuk/hause/cite";
import { citationMeta } from "@chrishayuk/hause/cite";
import { citationLd, breadcrumbLd } from "@chrishayuk/hause/seo";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { MODE_ROOM } from "@/data/forms";
import { buildIdentifiers } from "@/data/build";
import { ROOM_TITLES, ROOM_DESCRIPTIONS } from "./programmes";

export function roomRecord(mode: FormMode): CitationRecord {
  return { title: ROOM_TITLES[mode], abstract: ROOM_DESCRIPTIONS[mode], authors: ["Chris Hay"], published: "2026-08-29", revised: "2026-09-09", version: "0.1.0", kind: "page", publisher: "hause.design", url: "https://hause.design" + MODE_ROOM[mode].href, identifiers: buildIdentifiers() };
}
export function roomMetadata(mode: FormMode): Metadata {
  return { title: ROOM_TITLES[mode], description: ROOM_DESCRIPTIONS[mode], alternates: { canonical: MODE_ROOM[mode].href }, other: citationMeta(roomRecord(mode)) };
}
export function RoomRecord({ mode }: { mode: FormMode }) {
  const record = roomRecord(mode);
  return <><JsonLd data={citationLd(record)} /><JsonLd data={breadcrumbLd([{ name: "HAUSE", url: "https://hause.design" }, { name: "Forms", url: "https://hause.design/forms" }, { name: mode + "s", url: record.url }])} /></>;
}
