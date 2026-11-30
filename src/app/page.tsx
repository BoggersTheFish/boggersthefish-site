import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { DrawingTable } from "@/components/DrawingTable";
import { EnthusiaScene } from "@/components/EnthusiaScene";
import { SystemDrawing } from "@/components/SystemDrawing";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { publications } from "@/content/current";
import { enthusiaScene } from "@/lib/exhibits";

export const metadata = pageMetadata({ title: site.title, description: site.description, path: "/" });

const index = [
  { n: "01", title: "Thinking System", category: "Research / software", href: "/work/thinking-system", description: "Verifier-first reasoning, explicit state and inspectable evidence." },
  { n: "02", title: "PRIME", category: "Published research", href: "/research", description: "Finite adaptive representation and bounded cognition." },
  { n: "03", title: "Enthusia", category: "Worlds / engineering", href: "/work/enthusia", description: "Persistent multiplayer worlds, markets and guild systems." },
  { n: "04", title: "The archive", category: "Records / chronology", href: "/archive", description: "Project lineage, earlier experiments and the underlying public record." },
];

export default function Home() {
  return (
    <div className="atlas-home">
      <section className="shell atlas-hero" aria-labelledby="cover-title">
        <div className="atlas-topline"><span>Independent work / Ben Michalek</span><span>Personal index — 2026</span></div>
        <div className="atlas-intro">
          <div>
            <h1 id="cover-title">Boggers<span>The</span>Fish<span className="atlas-period">.</span></h1>
            <p className="atlas-lede">I build systems.<br/>I keep the evidence.</p>
          </div>
          <div className="atlas-intro-note">
            <p>Research software, persistent virtual worlds and archival tools. A record of what I have made, what works, and what I am still figuring out.</p>
            <Link className="atlas-action" href="/about">About me <ArrowRight size={18} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="atlas-index" aria-label="Featured projects">
          {index.map(item => <Link className="atlas-index-row" key={item.n} href={item.href}>
            <span className="atlas-number">{item.n}</span>
            <span className="atlas-index-name">{item.title}</span>
            <span className="atlas-category">{item.category}</span>
            <span className="atlas-index-description">{item.description}</span>
            <ArrowUpRight size={21} strokeWidth={1.6} aria-hidden="true"/>
          </Link>)}
        </div>
        <div className="atlas-index-foot"><span>Selected entries from the public collection</span><Link href="/projects" className="atlas-action">View all work <ArrowRight size={17} aria-hidden="true"/></Link></div>
      </section>
      <section className="shell atlas-work" aria-labelledby="work-title">
        <header className="atlas-section-title"><span>01 / Selected work</span><h2 id="work-title">Two kinds of systems.</h2></header>
        <div className="atlas-work-grid">
          <article className="atlas-work-item">
            <Link className="atlas-art atlas-world" href="/work/enthusia" aria-label="Explore Enthusia"><EnthusiaScene sizes="(max-width: 750px) 95vw, 48vw"/></Link>
            <div className="atlas-image-caption"><span>01 — Virtual worlds</span><a href={enthusiaScene.source}>Season 1 / source</a></div>
            <h3><Link href="/work/enthusia">Enthusia <ArrowUpRight aria-hidden="true" size={24}/></Link></h3>
            <p>Engineering the rules, economies and persistent infrastructure behind a Minecraft community.</p>
          </article>
          <article className="atlas-work-item">
            <Link className="atlas-art atlas-diagram" href="/work/thinking-system" aria-label="Explore Thinking System"><SystemDrawing kind="authority"/></Link>
            <div className="atlas-image-caption"><span>02 — Computational systems</span><span>Architecture / schematic</span></div>
            <h3><Link href="/work/thinking-system">Thinking System <ArrowUpRight aria-hidden="true" size={24}/></Link></h3>
            <p>Reasoning systems where proposals, explicit constraints and verification have separate roles.</p>
          </article>
        </div>
      </section>
      <section className="shell atlas-laboratory" aria-labelledby="drawing-title">
        <header className="atlas-section-title"><span>02 / The laboratory</span><h2 id="drawing-title">An instrument, not an illustration.</h2></header>
        <div className="atlas-instrument drawing-band">
          <div className="drawing-copy"><p className="press-label">Experiment 01 / Polar curves</p><h3>Draw the relationship.</h3><p>Change the ratio and phase to explore how a closed curve forms. The geometry responds directly to your input.</p><Link className="atlas-action" href="/lab">Explore experiments <ArrowRight size={18} aria-hidden="true"/></Link></div>
          <DrawingTable />
        </div>
      </section>
      <section className="shell atlas-records" aria-labelledby="record-title">
        <header className="atlas-section-title"><span>03 / The record</span><h2 id="record-title">Research &amp; provenance.</h2></header>
        <div className="press-publications">
          {publications.map(publication => <article key={publication.doi}><p className="press-label">{publication.date}</p><div><h3><a href={publication.href}>{publication.title}</a></h3><p>{publication.summary}</p></div><a className="atlas-action" href={publication.href}>Zenodo <ArrowUpRight size={16} aria-hidden="true"/></a></article>)}
        </div>
        <div className="atlas-record-links"><Link href="/publications">Publications <ArrowRight size={19} aria-hidden="true"/></Link><Link href="/proof-bank">Proof bank <ArrowRight size={19} aria-hidden="true"/></Link><Link href="/archive">Archive <ArrowRight size={19} aria-hidden="true"/></Link></div>
      </section>
    </div>
  );
}
