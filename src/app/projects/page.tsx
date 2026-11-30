import { PageHeading, TextLink } from "@/components/Editorial";
import { WorkExplorer } from "@/components/WorkExplorer";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Work",
  description:
    "Selected research, systems, archival tools and multiplayer engineering by Ben Michalek. Public evidence and private prototypes clearly distinguished.",
  path: "/projects",
});
export default function Projects() {
  return (
    <div className="shell">
      <PageHeading title="Work">
        Software, research, archives and multiplayer worlds.
      </PageHeading>
      <section className="section" style={{ paddingTop: 0 }}>
        <WorkExplorer />
        <div className="archive-notice">
          Status describes the available evidence, not a promise of production
          readiness. Private work is presented at architecture level only.
        </div>
        <TextLink href="/lineage">
          Explore the earlier research lineage
        </TextLink>
      </section>
    </div>
  );
}
