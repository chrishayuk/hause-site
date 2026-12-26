import {EVAL_PLAIN} from "./evaluations";
import type {NavLink} from "@chrishayuk/hause/components/NavShell";
export const SITE_NAV:NavLink[]=[
 {href:"/problems",label:"Why",group:"UNDERSTAND"},
 {href:"/knowledge",label:"Everything, linked",group:"UNDERSTAND",panelOnly:true},
 {href:"/in-practice",label:"Examples",group:"UNDERSTAND",panelOnly:true},
 {href:"/ai-native-design-systems",label:"Other design systems",group:"UNDERSTAND",panelOnly:true},
 {href:"/choosing",label:"Which form do I need?",group:"EXPLORE",panelOnly:true},
 {href:"/forms",label:"Forms",group:"EXPLORE"},
 {href:"/statements",label:"Forms you read",group:"EXPLORE",panelOnly:true},
 {href:"/instruments",label:"Forms you use",group:"EXPLORE",panelOnly:true},
 {href:"/performances",label:"Forms you watch",group:"EXPLORE",panelOnly:true},
 {href:"/publication",label:"Films and sources",group:"EXPLORE",panelOnly:true},
 {href:"/evidence",label:"Test results",group:"EVIDENCE"},
 {href:"/how-hause-grew",label:"Where it came from",group:"EVIDENCE",panelOnly:true},
 ...["choosing-1","routing-1","routing-2","reading-1","reading-2"].map(slug=>({href:`/evals/${slug}`,label:EVAL_PLAIN.find(e=>e.id===slug)!.title,group:"EVIDENCE",panelOnly:true})),
 {href:"/ask",label:"Ask",group:"BUILD",accent:true},
 {href:"/use",label:"Set up",group:"BUILD",boxed:true},
];
const primaryOrder=["/problems","/forms","/ask","/evidence","/use"];
SITE_NAV.sort((a,b)=>(a.panelOnly?99:primaryOrder.indexOf(a.href))-(b.panelOnly?99:primaryOrder.indexOf(b.href)));
export const FOOTER_GROUPS=[...new Set(SITE_NAV.map(n=>n.group!))].map(label=>({label,links:SITE_NAV.filter(n=>n.group===label).map(n=>({href:n.href,label:n.label}))}));
export const SITE_PATHS=["/",...SITE_NAV.map(n=>n.href)];
