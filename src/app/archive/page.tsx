import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArchiveTimeline } from "@/components/ArchiveTimeline";
import { PageHeading } from "@/components/Editorial";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Archive",
  description:
    "A reading map for the Thinking System proof bank, project lineage, historical models, documentation and field notes.",
  path: "/archive",
});
const routes = [
  [
    "Proof bank",
    "/proof-bank",
    "Receipts, toy experiments, drafts and planned tests. Read the status and limitation beside every result.",
  ],
  [
    "Project lineage",
    "/lineage",
    "How the earlier graph, model and systems experiments relate to the wider programme.",
  ],
  [
    "Documentation",
    "/docs",
    "Technical explanations, architecture notes and reproduction guidance.",
  ],
  [
    "Field notes",
    "/blog",
    "Earlier writing and snapshots of the research as it developed.",
  ],
  [
    "Model archive",
    "/latest",
    "Historical model artifacts and checkpoints. A listing is not a current capability claim.",
  ],
  [
    "Research roadmap",
    "/roadmap",
    "Recorded directions and open questions. Plans are not completed work.",
  ],
  [
    "Run TS-Reasoner",
    "/run-ts-reasoner",
    "The retained hands-on route into the earlier bounded reasoner.",
  ],
  [
    "Enthusia overview",
    "/enthusia",
    "The earlier server-development overview and plugin ecosystem.",
  ],
];
export default function Archive() {
  return (
    <div className="shell">
      <PageHeading title="Project archive">
        Earlier projects, research notes, software documentation and model releases.
      </PageHeading>
      <section className="archive-register" aria-label="Archive collection">
        {routes.map(([title, href, body]) => (
          <Link key={href} href={href} className="archive-register-row">
            <h2>{title}</h2>
            <p>{body}</p><ArrowUpRight size={20} aria-hidden="true"/>
          </Link>
        ))}
      </section>
      <ArchiveTimeline />
    </div>
  );
}
