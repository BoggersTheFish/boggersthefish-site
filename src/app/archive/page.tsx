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
    "01",
    "Proof bank",
    "/proof-bank",
    "Receipts, toy experiments, drafts and planned tests. Read the status and limitation beside every result.",
  ],
  [
    "02",
    "Project lineage",
    "/lineage",
    "How the earlier graph, model and systems experiments relate to the wider programme.",
  ],
  [
    "03",
    "Documentation",
    "/docs",
    "Technical explanations, architecture notes and reproduction guidance.",
  ],
  [
    "04",
    "Field notes",
    "/blog",
    "Earlier writing and snapshots of the research as it developed.",
  ],
  [
    "05",
    "Model archive",
    "/latest",
    "Historical model artifacts and checkpoints. A listing is not a current capability claim.",
  ],
  [
    "06",
    "Research roadmap",
    "/roadmap",
    "Recorded directions and open questions. Plans are not completed work.",
  ],
  [
    "07",
    "Run TS-Reasoner",
    "/run-ts-reasoner",
    "The retained hands-on route into the earlier bounded reasoner.",
  ],
  [
    "08",
    "Enthusia overview",
    "/enthusia",
    "The earlier server-development overview and plugin ecosystem.",
  ],
];
export default function Archive() {
  return (
    <div className="shell">
      <PageHeading title="The archive">
        Project history, older interfaces and the records behind the research.
      </PageHeading>
      <section className="archive-register" aria-label="Archive collection">
        {routes.map(([number, title, href, body]) => (
          <Link key={href} href={href} className="archive-register-row">
            <span className="atlas-number">{number}</span><h2>{title}</h2>
            <p>{body}</p><ArrowUpRight size={20} aria-hidden="true"/>
          </Link>
        ))}
      </section>
      <ArchiveTimeline />
    </div>
  );
}
