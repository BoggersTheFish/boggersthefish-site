import Link from "next/link";
import { notFound } from "next/navigation";
import { work } from "@/content/work";
import { SystemDrawing } from "@/components/SystemDrawing";
import { AuthorityExplorer } from "@/components/AuthorityExplorer";
import { TextLink } from "@/components/Editorial";
import { MotionPlate } from "@/components/MotionPlate";
import { EnthusiaScene } from "@/components/EnthusiaScene";
import { enthusiaScene } from "@/lib/exhibits";
import { pageMetadata } from "@/lib/metadata";
export function generateStaticParams() {
  return work.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = work.find((p) => p.slug === slug);
  return p
    ? pageMetadata({
        title: p.title,
        description: p.summary,
        path: `/work/${slug}`,
      })
    : {};
}
export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = work.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <article className="shell">
      <header className="case-header">
        <Link className="breadcrumb" href="/projects">
          ← All work
        </Link>
        <div className="case-meta">
          <span className="eyebrow">{p.category}</span>
          <span className="status">{p.status}</span>
        </div>
        <h1>{p.title}</h1>
        <p className="lede">{p.summary}</p>
      </header>
      {p.slug === "enthusia" ? (
        <section className="manual-spread" aria-labelledby="world-manual">
          <h2 id="world-manual">Enthusia / Season 1</h2>
          <figure>
            <EnthusiaScene sizes="(max-width: 760px) 95vw, 90vw" />
            <figcaption>
              Season 1 spawn, from the <a className="underline" href={enthusiaScene.source}>Enthusia SMP gallery</a>. Server builds are shown as community work.
            </figcaption>
          </figure>
          <div className="manual-study">
            <MotionPlate image="world.webp" film="world-art.mp4" alt="An isometric illustration of a small stepped block landscape" caption="Isometric terrain study" playLabel="Play terrain study" />
          </div>
        </section>
      ) : p.slug === "prime" ? (
        <div className="case-exhibit">
          <MotionPlate image="prime.webp" film="prime-introduction.mp4" alt="A proposed change enters a diamond representing the verification step" caption="PRIME · Proposal, verification and record" playLabel="Play introduction" />
        </div>
      ) : (
        <figure className="case-visual exhibit-art" data-project={p.slug}>
          <SystemDrawing kind={p.visual} />
          <figcaption>
            <h2>Architecture sketch</h2>
            <p>A schematic of the central idea. See the implementation and sources below for the scope.</p>
          </figcaption>
        </figure>
      )}
      <div className="case-body">
        <nav className="case-toc" aria-label="Case study sections">
          <p className="eyebrow">In this study</p>
          {[
            ["question", "The question"],
            ["approach", "The approach"],
            ["implementation", "What was built"],
            ["results", "Results & status"],
            ["limits", "Boundaries"],
            ["sources", "Explore further"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="case-prose">
          <section id="question" className="case-section">
            <p className="eyebrow">Question</p>
            <h2>The question</h2>
            <p>{p.question}</p>
          </section>
          <section id="approach" className="case-section">
            <p className="eyebrow">Method</p>
            <h2>Approach</h2>
            <p>{p.approach}</p>
            {(p.slug === "prime" || p.slug === "thinking-system") && (
              <AuthorityExplorer />
            )}
          </section>
          <section id="implementation" className="case-section">
            <p className="eyebrow">Implementation</p>
            <h2>What was built</h2>
            <ul>
              {p.implemented.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section id="results" className="case-section">
            <p className="eyebrow">Evidence</p>
            <h2>Results and status</h2>
            <p>{p.outcome}</p>
            {p.slug === "adaptive-state" && (
              <div
                className="benchmark"
                aria-label="Reported T-Maze success: failed parent 79.786 percent; independently frozen correction 99.998 percent"
              >
                <div className="benchmark-row">
                  <span>v0.1 · 5 seeds</span>
                  <div className="benchmark-track">
                    <div
                      className="benchmark-bar"
                      style={{ width: "79.786%" }}
                    />
                  </div>
                  <span>79.786%</span>
                </div>
                <div className="benchmark-row">
                  <span>v0.2 · 20 new seeds</span>
                  <div className="benchmark-track">
                    <div
                      className="benchmark-bar"
                      style={{ width: "99.998%" }}
                    />
                  </div>
                  <span>99.998%</span>
                </div>
                <p className="benchmark-caption">
                  Reported mean T-Maze success; 0–100% scale. Different
                  evaluation protocols and seeds, not a paired comparison. v0.1
                  failed its frozen 90% gate. Source: the{" "}
                  <a href="https://github.com/BoggersTheFish/ts-adaptive-state-abstraction">
                    public artifact README
                  </a>
                  .
                </p>
              </div>
            )}
          </section>
          <section id="limits" className="case-section boundary">
            <p className="eyebrow">Claim boundary</p>
            <h2>Scope and limitations</h2>
            <p>{p.limits}</p>
          </section>
          <section id="sources" className="case-section">
            <p className="eyebrow">Sources</p>
            <h2>Source material</h2>
            {p.sources.length ? (
              <div className="source-list">
                {p.sources.map((s) => (
                  <div key={s.url}>
                    <Link href={s.url}>{s.label} ↗</Link>
                    <small>{s.note}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p>
                Source and operational evidence are private. This overview draws
                on project documentation and is not a public reproduction
                package. <Link href="/contact">Get in touch</Link> to discuss
                the engineering.
              </p>
            )}
            <p className="eyebrow mt-6">Editorial review / 26 October 2026</p>
          </section>
          <TextLink href="/projects">Back to the work</TextLink>
        </div>
      </div>
    </article>
  );
}
