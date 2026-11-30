import Link from "next/link";
import { PageHeading, TextLink } from "@/components/Editorial";
import { publications } from "@/content/current";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Publications & evidence",
  description:
    "Versioned research software by Ben Michalek, with permanent Zenodo records, source links and explicit scope boundaries.",
  path: "/publications",
});
export default function Publications() {
  return (
    <div className="shell">
      <PageHeading title="Publications">
        Versioned research software, with source, permanent DOI records and the limits of each result.
      </PageHeading>
      <section className="section">
        <div className="publication-list">
          {publications.map((p, i) => (
            <article key={p.doi} className="publication-item">
              <div>
                <p className="eyebrow">{p.date}</p>
                <p>{p.type}</p>
              </div>
              <div>
                <h2 className="serif text-4xl leading-tight">{p.title}</h2>
                <p>{p.summary}</p>
                <p className="eyebrow">DOI {p.doi}</p>
                <div className="hero-actions">
                  <TextLink href={p.href}>Permanent record</TextLink>
                  <TextLink
                    href={i === 0 ? "/work/prime" : "/work/adaptive-state"}
                  >
                    Read the case study
                  </TextLink>
                </div>
              </div>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
        <p className="archive-notice">
          Publication metadata checked against the Zenodo records on 26 October
          2026. Reported results are attributed to their artifacts; this website
          is not a new replication.
        </p>
      </section>
      <section className="prose-columns">
        <h2>
          Reading the
          <br />
          evidence trail.
        </h2>
        <div>
          <p>
            Start with the frozen claim, then the setup and result. Check the
            protocol, negative controls and reproduction instructions before
            generalising beyond the experiment.
          </p>
          <p>
            For adaptive state abstraction, the first sealed evaluation failed.
            The passing correction uses a separately frozen protocol and
            untouched seeds. Both stay visible. For PRIME, internal benchmark
            improvements coexist with an explicit oracle gap and non-comparable
            external planner results.
          </p>
          <TextLink href="/proof-bank">Open the proof bank</TextLink>
        </div>
      </section>
      <section className="section reading-grid">
        <Link href="/archive" className="reading-row">
          <p className="eyebrow">History & context</p>
          <h2>Research archive ↗</h2>
          <p>Receipts, earlier project pages, documentation and field notes.</p>
        </Link>
        <a href="https://github.com/BoggersTheFish" className="reading-row">
          <p className="eyebrow">Source code</p>
          <h2>Public repositories ↗</h2>
          <p>Read version-specific claims and licences in each project.</p>
        </a>
      </section>
    </div>
  );
}
