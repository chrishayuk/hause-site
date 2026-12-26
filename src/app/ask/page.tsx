import Link from "next/link";
import {Hero} from "@chrishayuk/hause/components/forms/Hero";
import {AskHause} from "@/components/AskHause";
import {knowledgeGraph} from "@/data/knowledge";
export const metadata={title:"Ask the connected system",alternates:{canonical:"/ask"},description:"Ask about HAUSE’s forms, film capabilities, source citations and recorded contributions. Follow each answer back to the system record."};
export default async function AskPage({searchParams}:{searchParams:Promise<{q?:string}>}){const{q=""}=await searchParams;const g=knowledgeGraph();return <main><Hero kicker="ASK" title="What do you want to show?" dek="Type it in your own words, like “three price plans” or “a test that failed”. You get a form to use, and why. If nothing fits, it says so."/><div className="ask-map hause-grid"><div className="col-span-12 md:col-start-2 md:col-span-10"><p className="voice-system">It answers from {g.coverage.forms} forms and the notes behind them.</p><Link href="/knowledge">See everything it knows</Link></div></div><AskHause initialQuery={q.slice(0,300)}/></main>;}
