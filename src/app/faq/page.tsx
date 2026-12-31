import type {Metadata} from "next";
import {siteConfig} from "@/lib/site";
export const metadata:Metadata={title:"Frequently Asked Questions",description:"Answers about AFD digital strategy, product and project support, websites, e-commerce and AI-enabled systems."};
const faqs=[
{q:"What does A.F Digital Solutions do?",a:"AFD supports businesses with digital strategy, product management and product strategy, project support, websites and e-commerce, and practical AI and digital systems."},
{q:"Can AFD help plan a digital product before it is built?",a:"Yes. Product strategy and planning can clarify the problem, intended users, requirements, priorities and a sensible first version before development begins."},
{q:"Does AFD build websites and online stores?",a:"Website and e-commerce planning and development are part of AFD's service offering. The scope and technology depend on the business need."},
{q:"Can AFD help improve an existing business process?",a:"AFD can help review the process, identify practical improvements and assess whether existing tools, automation or AI-enabled systems are appropriate."},
{q:"Does every project need AI?",a:"No. AI is considered only when it offers a useful fit for the problem. A simpler process or conventional digital tool may be the better solution."},
{q:"How do I start working with AFD?",a:"Use the Contact page to start an enquiry. Share the business context, the challenge and the outcome you want to achieve."}
];
export default function FAQ(){const jsonLd={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(item=>({"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a}}))};return <section className="subpage"><div className="container narrow"><p className="eyebrow">ANSWERS & GUIDANCE</p><h1>Frequently asked<br/><em>questions.</em></h1><p className="page-lead">A quick introduction to how AFD approaches digital work and the kinds of support available.</p><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/><div className="faq-list">{faqs.map(item=><details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>}
