"use client";

import { useState } from "react";
import { MARKS, laneOf } from "@/data/genealogy";
import { spoken } from "@/data/plain";
import { FormGlyph } from "./FormGlyph";

const PLACES: Record<string, string> = { "THE CODEX": "an early exhibition called The Codex", VINDEX3: "VINDEX3", CHRISHAYUK: "CHRISHAYUK" };
const place = (origin?: string) => { const lane = laneOf(origin); return lane && (PLACES[lane] ?? lane.charAt(0) + lane.slice(1).toLowerCase()); };
const day = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Every form. Bright ones have a recorded origin; press one to read it. */
export function OriginsPicture() {
  const [at, setAt] = useState(MARKS.findIndex(m => m.origin && m.date));
  const m = MARKS[at];
  return <div>
    <div className="origins" role="group" aria-label="Choose a form">{MARKS.map((x, i) => <button type="button" key={x.name} aria-pressed={i === at} aria-label={spoken(x.name)} data-known={!!x.origin} onClick={() => setAt(i)}><FormGlyph name={x.name} /></button>)}</div>
    <p className="origins-says" aria-live="polite"><strong>{spoken(m.name)}</strong> {m.origin ? `was made for ${place(m.origin)}${m.date ? `, on ${day(m.date)}` : ""}.` : "is older than our notes. We don’t know which page needed it first."}</p>
    <p className="home-note">Press a form. Faint ones have no record.</p>
  </div>;
}
