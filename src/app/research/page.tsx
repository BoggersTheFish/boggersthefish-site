import Link from "next/link";
import { PageHeading, TextLink } from "@/components/Editorial";
import { AuthorityExplorer } from "@/components/AuthorityExplorer";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Research",
  description:
    "The Thinking System programme: structured state, verifier authority, adaptive representation and bounded evidence.",
  path: "/research",
});
export default function Research() {
  return (
    <div className="shell">
      <PageHeading title="Research">
        The Thinking System programme explores reasoning through structured state, explicit constraints and evidence.
      </PageHeading>
      <section className="prose-columns">
        <h2>
          Reasoning with verifiers
        </h2>
        <div>
          <p>
            A system can produce a plausible answer and still be wrong. My
            research asks how to keep the proposing mechanism separate from the
            authority that decides what the system accepts.
          </p>
          <p>
            The programme studies verifier-gated transitions, residual accounting and representation
            repair within declared, bounded domains.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Proposal → evidence → authority.</h2>
          </div>
          <p>
            Select a stage to see what it does—and what it is not allowed to
            decide.
          </p>
        </div>
        <AuthorityExplorer />
        <noscript>
          <p className="no-js-note">
            The sequence is propose, inspect, verify, then record. Proposals do
            not certify themselves; declared evidence and verifiers govern
            acceptance, rejection or abstention.
          </p>
        </noscript>
      </section>
      <div className="reading-grid">
        <Link href="/work/prime" className="reading-row">
          <p className="eyebrow">Published software / v1.0.0</p>
          <h2>PRIME ↗</h2>
          <p>
            Selective information acquisition, persistent representation repair
            and explicit abstention in finite research settings.
          </p>
        </Link>
        <Link href="/work/adaptive-state" className="reading-row">
          <p className="eyebrow">Published software / v0.2.0</p>
          <h2>Adaptive state abstraction ↗</h2>
          <p>
            Compact state construction under partial observability, including
            the failed initial evaluation and separately frozen correction.
          </p>
        </Link>
        <Link href="/work/thinking-system" className="reading-row">
          <p className="eyebrow">Canonical repository / alpha</p>
          <h2>Thinking System ↗</h2>
          <p>
            The public kernel, structured reasoning substrate and wider research
            lineage. Implementation and roadmap remain distinct.
          </p>
        </Link>
        <Link href="/lab" className="reading-row">
          <p className="eyebrow">Exploratory work</p>
          <h2>The laboratory ↗</h2>
          <p>
            Finite language experiments, custom GPU tooling and ongoing
            investigations that have not become release claims.
          </p>
        </Link>
      </div>
      <section className="prose-columns">
        <h2>
          What the evidence supports
        </h2>
        <div>
          <p>
            These projects do not establish general intelligence, unrestricted
            language understanding, universal planning optimality or general
            safety. Each result is tied to a particular representation family,
            evidence contract, environment and compute budget.
          </p>
          <p>
            A software deposit is a permanent artifact, not an automatic stamp
            of peer review. A test passing is useful evidence within its setup.
            A failure remains evidence too.
          </p>
          <div className="hero-actions">
            <TextLink href="/publications">Publications</TextLink>
            <TextLink href="/proof-bank">Proof bank</TextLink>
          </div>
        </div>
      </section>
      <section className="section">
        <p className="eyebrow">Earlier formulations</p>
        <h2 className="serif text-4xl mt-4 mb-5">
          From wave dynamics to explicit authority.
        </h2>
        <p className="max-w-2xl text-sm" style={{ color: "var(--muted)" }}>
          The older work explores tension, graph relaxation, propagation and
          revision. The lineage preserves those experiments without treating
          every historical idea as a current implemented capability.
        </p>
        <TextLink href="/lineage">Read the lineage</TextLink>
      </section>
    </div>
  );
}
