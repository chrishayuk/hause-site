/** Reading guide to the published evaluations; results remain in their dated records. */
export const EVALUATIONS=[
 {id:"choosing-1",title:"Can a model choose the right form?",text:"Three selectors face the same unfamiliar content: names and descriptions, the full selection grammar, and the deployed deterministic resolver. Read the scores and the failure analysis together."},
 {id:"routing-1",title:"Can Ask recognise the kind of question?",text:"The same vocabulary is used to request different kinds of answers. This tests routing before retrieval or form selection."},
 {id:"routing-2",title:"Do records improve selection on fresh material?",text:"A follow-up tests moving selection from keyword scaffolding to the choosing records. It separates unfamiliar questions from phrasings already encountered."},
 {id:"reading-1",title:"What does a reader learn from this site?",text:"Fresh model contexts read the public corpus and answer eight questions with sources. The record examines the understanding the site creates, including its omissions."},
 {id:"reading-2",title:"Does stating a boundary change the conclusion?",text:"Two sentences are added to the homepage and the reading exercise is repeated. The record follows whether the boundary travels, and which sources readers use."},
];

/** The same five tests, said plainly. scripts/section-coverage.ts checks each score against its record. */
export const EVAL_PLAIN=[
 {id:"choosing-1",right:122,of:124,title:"Can an AI pick the right form?",text:"We gave an AI the name of each form and one line about it. It nearly always picked the right one. A keyword search managed 8.",note:"We wrote the questions ourselves."},
 {id:"routing-1",right:58,of:60,title:"Does Ask know what you want?",text:"Ask nearly always worked out what kind of question it was. But only 40 of the 60 answers were the right ones.",note:"The person who built Ask also wrote the test."},
 {id:"routing-2",right:3,of:12,title:"Can Ask pick a form for you?",text:"Not well. We asked twelve times in everyday words, and it was right three times. The older method was never right.",note:"Twelve questions is a small test."},
 {id:"reading-1",right:20,of:27,title:"What do AIs learn from this site?",text:"Three AIs read the site and answered eight questions. Of the 27 things they said, 20 were backed by the site. Six were guesses, and they said so. One went too far.",note:"This was the site on 31 August 2026."},
 {id:"reading-2",right:2,of:3,title:"Did our fix work?",text:"The site never said what HAUSE isn’t for. We added two sentences and asked three more AIs. Two of them quoted the new lines.",note:"Three readers is a very small test."},
] as const;
