import Link from "next/link";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { publications, verifiedLinks } from "@/content/current";

export const metadata = pageMetadata({ title: site.title, description: site.description, path: "/" });

const projects = [
  { title: "Thinking System", href: "/work/thinking-system", category: "Python · Alpha", summary: "Research into structured reasoning, graph-based state and verifier-gated updates.", source: verifiedLinks.thinkingSystem },
  { title: "PRIME", href: "/work/prime", category: "Python · Published software", summary: "A finite architecture for selective information acquisition, representation repair and abstention.", source: verifiedLinks.prime },
  { title: "Adaptive state abstraction", href: "/work/adaptive-state", category: "Python · Published software", summary: "Experiments on memory representation and evidence-based state repair under partial observability.", source: verifiedLinks.adaptiveStateRepo },
  { title: "Enthusia", href: "/work/enthusia", category: "Kotlin / Java · Public code", summary: "Minecraft server development, including player markets, guilds and cross-platform integrations.", source: verifiedLinks.enthusiaMarket },
  { title: "BoggersTheDatabase", href: "/work/database", category: "Private project", summary: "Local-first personal archival infrastructure, indexing, provenance and search." },
  { title: "Photo Registry", href: "/work/photo-registry", category: "Private prototype", summary: "Non-destructive photograph cataloguing, metadata review and scanning workflows." },
];

export default function Home() {
  return (
    <div className="shell professional-home">
      <section className="profile-intro">
        <h1>Ben Michalek</h1>
        <p className="profile-subtitle">Software development and independent AI research</p>
        <p className="profile-summary">I develop research software focused on structured reasoning and verification, alongside Minecraft server plugins and personal data management tools. I publish source code, experimental results and software releases under the name BoggersTheFish.</p>
        <div className="profile-links">
          <a href={site.github}><Github size={18} aria-hidden="true"/> GitHub</a>
          <a href={site.huggingFace}>Hugging Face <ArrowUpRight size={15} aria-hidden="true"/></a>
          <a href={site.zenodo}>Zenodo <ArrowUpRight size={15} aria-hidden="true"/></a>
          <a href={`mailto:${site.email}`}><Mail size={17} aria-hidden="true"/> Email</a>
        </div>
      </section>
      <section className="professional-section" aria-labelledby="projects-title">
        <div className="professional-heading"><h2 id="projects-title">Projects</h2><Link href="/projects">All projects <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
        <div className="professional-projects">
          {projects.map(p => <article key={p.href} className="professional-project">
            <div className="project-meta">{p.category}</div>
            <h3><Link href={p.href}>{p.title}<ArrowUpRight size={17} aria-hidden="true"/></Link></h3>
            <p>{p.summary}</p>
            {p.source && <a className="project-source" href={p.source}>Source / release <ArrowUpRight size={13} aria-hidden="true"/></a>}
          </article>)}
        </div>
      </section>
      <section className="professional-section" aria-labelledby="results-title">
        <div className="professional-heading"><h2 id="results-title">Research results</h2><Link href="/research">Research overview <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
        <div className="research-summary">
          <article><h3>PRIME v1.0.0</h3><div className="result-value">97 / 100</div><p>Fresh test worlds with authorised passes; 3 abstentions and no incorrect authorised worlds.</p><a href={verifiedLinks.prime}>Release and methodology <ArrowUpRight size={14} aria-hidden="true"/></a></article>
          <article><h3>Adaptive state abstraction v0.2.0</h3><div className="result-value">99.998%</div><p>Reported success across 20 new seeds after a separately frozen correction. The original evaluation failed at 79.786%.</p><a href={verifiedLinks.adaptiveState}>Release and methodology <ArrowUpRight size={14} aria-hidden="true"/></a></article>
        </div>
        <p className="result-note">Results are from the linked software deposits and apply to their specific experimental conditions. They are not general AI capability claims.</p>
      </section>
      <section className="professional-section" aria-labelledby="publications-title">
        <div className="professional-heading"><h2 id="publications-title">Publications</h2><Link href="/publications">Publication details <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
        <div className="professional-publications">
          {publications.map(p => <article key={p.doi}><div><h3><a href={p.href}>{p.title}</a></h3><p>{p.date} · {p.type} · DOI {p.doi}</p></div><a href={p.href} aria-label={`Zenodo record for ${p.title}`}>Zenodo <ArrowUpRight size={15} aria-hidden="true"/></a></article>)}
        </div>
      </section>
      <section className="professional-section resource-section" aria-labelledby="resources-title">
        <div className="professional-heading"><h2 id="resources-title">Resources</h2></div>
        <div className="resource-links">
          <Link href="/lab"><strong>Experiments</strong><span>Interactive demos and prototypes.</span><ArrowUpRight size={17} aria-hidden="true"/></Link>
          <Link href="/proof-bank"><strong>Proof bank</strong><span>Tests, receipts and limitations.</span><ArrowUpRight size={17} aria-hidden="true"/></Link>
          <Link href="/archive"><strong>Project history</strong><span>Earlier work, notes and documentation.</span><ArrowUpRight size={17} aria-hidden="true"/></Link>
        </div>
      </section>
    </div>
  );
}
