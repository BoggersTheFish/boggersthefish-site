import Link from "next/link";
import { DrawingTable } from "@/components/DrawingTable";
import { EnthusiaScene } from "@/components/EnthusiaScene";
import { MotionPlate } from "@/components/MotionPlate";
import { SystemDrawing } from "@/components/SystemDrawing";
import { TextLink } from "@/components/Editorial";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { publications } from "@/content/current";
import { enthusiaScene } from "@/lib/exhibits";

export const metadata = pageMetadata({ title: site.title, description: site.description, path: "/" });

export default function Home() {
  return (
    <div className="home-press">
      <section className="shell press-cover" aria-labelledby="cover-title">
        <div className="cover-text">
          <p className="press-label">Personal site of Ben Michalek</p>
          <h1 id="cover-title"><span>A place for</span>{" "}<em>things I make.</em></h1>
          <p className="cover-summary">I build software, work on Minecraft worlds, and keep a record of the experiments along the way.</p>
          <div className="cover-links">
            <a className="ink-button" href="#selected">Explore the work <span aria-hidden="true">↓</span></a>
            <Link className="inline-link" href="/about">About me <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <MotionPlate
          image="fish.webp"
          film="opening.mp4"
          alt="An engraved fish printed in cream and vermilion, with curved cross sections and lines of flowing water"
          caption="The fish, first impression"
          playLabel="Play opening"
          eager
        />
      </section>

      <section className="shell home-selection" id="selected" aria-labelledby="selected-title">
        <header className="press-section-heading">
          <h2 id="selected-title">Selected work</h2>
          <TextLink href="/projects">Full project index</TextLink>
        </header>
        <div className="selected-spread">
          <article className="feature-world">
            <Link className="feature-image" href="/work/enthusia" tabIndex={-1} aria-hidden="true">
              <EnthusiaScene sizes="(max-width: 750px) 95vw, 57vw" />
            </Link>
            <div className="feature-credit"><a href={enthusiaScene.source}>Enthusia SMP · Season 1 spawn</a></div>
            <div className="feature-caption">
              <p className="press-label">Multiplayer worlds</p>
              <h3><Link href="/work/enthusia">Enthusia &amp; server systems <span aria-hidden="true">↗</span></Link></h3>
              <p>Market stalls, guilds and the plugins behind a persistent Minecraft world.</p>
            </div>
          </article>
          <div className="selected-side">
            <article className="feature-thinking">
              <Link className="feature-diagram" href="/work/thinking-system" tabIndex={-1} aria-hidden="true">
                <SystemDrawing kind="authority" />
              </Link>
              <div className="feature-caption">
                <p className="press-label">Research software · Alpha</p>
                <h3><Link href="/work/thinking-system">Thinking System <span aria-hidden="true">↗</span></Link></h3>
                <p>Reasoning with inspectable state, explicit constraints and a verifier.</p>
              </div>
            </article>
            <article className="feature-archive">
              <div className="feature-caption">
                <p className="press-label">Archival tools · Private prototype</p>
                <h3><Link href="/work/photo-registry">Photo Registry <span aria-hidden="true">↗</span></Link></h3>
                <p>Catalogue photographs and scans while preserving the originals.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="drawing-band" aria-labelledby="drawing-title">
        <div className="shell drawing-spread">
          <div className="drawing-copy">
            <p className="press-label">From the lab</p>
            <h2 id="drawing-title">Draw the relationship.</h2>
            <p>A line winds around the origin while its distance from the centre varies. Change the ratio to see when it closes. Shift the phase to move the peaks around the line.</p>
            <TextLink href="/lab">Explore the lab</TextLink>
          </div>
          <DrawingTable />
        </div>
      </section>

      <section className="shell press-reading" aria-labelledby="reading-title">
        <header className="press-section-heading">
          <h2 id="reading-title">Research in print</h2>
          <TextLink href="/publications">All publications</TextLink>
        </header>
        <div className="press-publications">
          {publications.map((publication) => (
            <article key={publication.doi}>
              <p className="press-label">{publication.date}</p>
              <div><h3><a href={publication.href}>{publication.title}</a></h3><p>{publication.summary}</p></div>
              <a className="inline-link" href={publication.href} aria-label={`Zenodo record for ${publication.title}`}>Zenodo <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <div className="archive-doorway">
          <p>Older interfaces, project history and the records behind the research.</p>
          <TextLink href="/archive">Enter the archive</TextLink>
        </div>
      </section>
    </div>
  );
}
