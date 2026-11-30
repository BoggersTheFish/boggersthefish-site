import Link from "next/link";
import { DrawingTable } from "@/components/DrawingTable";
import { PageHeading, TextLink } from "@/components/Editorial";
import { work } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Lab",
  description:
    "Exploratory engineering: finite language systems, GPU experiments, agent orchestration and private computing prototypes.",
  path: "/lab",
});
const experiments = [
  {
    title: "Adaptive Engine Lab",
    label: "Public research experiment",
    href: "https://github.com/BoggersTheFish/ts-adaptive-engine-lab",
    body: "Finite construction learning, witness-guided representation repair and controlled agent fixtures. Supplied scaffolding and unresolved cases remain explicit.",
  },
  {
    title: "TensionForge",
    label: "Public GPU experiment",
    href: "/projects/tensionforge",
    body: "Custom OpenCL operations and CPU-reference verification on legacy hardware. A narrow runtime experiment, not a general training-performance claim.",
  },
  {
    title: "TensionLM",
    label: "Historical model experiment",
    href: "/projects/tensionlm",
    body: "Earlier experiments in tension-based language modelling. The archived repository and checkpoints remain available with their original limitations.",
  },
  {
    title: "PRIME working checkpoint",
    label: "Unofficial / unfinished",
    href: "https://github.com/BoggersTheFish/prime-v19-checkpoint",
    body: "Later development material whose README explicitly warns of missing parts and possible overclaims. It is not the published v1.0.0 release.",
  },
];
export default function Lab() {
  return (
    <div className="shell">
      <PageHeading title="The lab">
        Mathematical drawings, public experiments and notes on prototypes.
      </PageHeading>
      <section className="drawing-band lab-drawing" aria-labelledby="lab-drawing-title">
        <div className="drawing-spread">
          <div className="drawing-copy">
            <h2 id="lab-drawing-title">Draw the relationship.</h2>
            <p>Set the number of cycles per turn. The curve modulates its radius as it travels around the centre. Phase moves the peaks.</p>
          </div>
          <DrawingTable />
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Open notebooks</p>
            <h2>Public experiments</h2>
          </div>
        </div>
        <div className="reading-grid">
          {experiments.map((p) => (
            <Link className="reading-row" href={p.href} key={p.title}>
              <p className="eyebrow">{p.label}</p>
              <h3>{p.title} ↗</h3>
              <p>{p.body}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div>
            <p className="eyebrow">Behind the scenes</p>
            <h2>Private prototypes</h2>
          </div>
          <p>
            High-level engineering notes only. The underlying archives,
            operational access and personal records are not public.
          </p>
        </div>
        <div className="reading-grid">
          {work
            .filter((p) => p.status.startsWith("Private"))
            .map((p) => (
              <Link
                href={`/work/${p.slug}`}
                className="reading-row"
                key={p.slug}
              >
                <p className="eyebrow">{p.status}</p>
                <h3>{p.title} ↗</h3>
                <p>{p.summary}</p>
              </Link>
            ))}
        </div>
        <div className="section-end">
          <TextLink href="/projects">All selected work</TextLink>
        </div>
      </section>
    </div>
  );
}
