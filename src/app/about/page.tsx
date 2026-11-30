import Link from "next/link";
import { PageHeading, TextLink } from "@/components/Editorial";
import { FishMark } from "@/components/FishMark";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "About Ben Michalek",
  description:
    "Ben Michalek, also known as BoggersTheFish: independent developer, experimental AI researcher and systems builder.",
  path: "/about",
});
export default function About() {
  return (
    <div className="shell">
      <PageHeading title="Hi, I’m Ben.">
        I’m Ben Michalek, known online as BoggersTheFish. I develop software, run experiments and make tools for keeping and revisiting old work.
      </PageHeading>
      <section className="prose-columns">
        <div className="about-sigil">
          <FishMark />
        </div>
        <div>
          <p>
            I work across AI research, personal computing, archival tools and
            multiplayer systems. What connects them is an interest in how things
            fit together: what a system remembers, what it is allowed to change,
            and how you can tell whether it actually worked.
          </p>
          <p>
            Sometimes that means writing a verifier or a GPU kernel. Sometimes
            it means making a scanning workflow less frustrating, preserving the
            context around an old record, or building the systems behind a
            Minecraft community.
          </p>
          <p>
            I like following an idea far enough that it meets a real constraint.
            That is usually where the useful questions start.
          </p>
        </div>
      </section>
      <section className="prose-columns">
        <h2>
          Working with records
        </h2>
        <div>
          <p>
            My professional background includes clinical coding and operational
            environments. Alongside my technical work, that is part of a broader
            interest in structured information, careful interpretation and
            practical systems.
          </p>
          <p>
            In research, I try to make the distinction between a promising idea
            and a supported result easy to see. Published artifacts, prototypes,
            failed evaluations and future directions all have a place here. They
            do not all have the same evidential weight.
          </p>
          <TextLink href="/research">
            How that shows up in the research
          </TextLink>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Work and contact</h2>
          </div>
        </div>
        <div className="reading-grid">
          <Link href="/projects" className="reading-row">
            <h3>What I build ↗</h3>
            <p>
              Selected work, the questions behind it, and where each project
              stands.
            </p>
          </Link>
          <Link href="/contact" className="reading-row">
            <h3>Start a conversation ↗</h3>
            <p>
              Research, engineering, collaboration—or a problem worth thinking
              about.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
