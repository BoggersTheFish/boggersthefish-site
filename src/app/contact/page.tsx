import { PageHeading, TextLink } from "@/components/Editorial";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Ben Michalek about research, engineering, collaboration or an interesting problem.",
  path: "/contact",
});
export default function Contact() {
  return (
    <div className="shell">
      <PageHeading
        eyebrow="Say hello / 05"
        title={
          <>
            An interesting problem
            <br />
            is a good <em>introduction.</em>
          </>
        }
      >
        Research questions, engineering projects, useful criticism and
        unexpected connections. I’d like to hear what you’re working on.
      </PageHeading>
      <section className="section">
        <p className="eyebrow mb-5">Email is the best place to start</p>
        <a className="contact-address" href={`mailto:${site.email}`}>
          {site.email} ↗
        </a>
        <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
          Opens your email app. No account or contact form required.
        </p>
      </section>
      <section className="prose-columns">
        <h2>
          Give me a little
          <br />
          context.
        </h2>
        <div>
          <p>
            A short introduction, the problem you’re exploring and a relevant
            link are plenty. For research questions, a particular claim, paper
            or reproducible example makes the conversation easier to ground.
          </p>
          <p>
            You do not need a polished proposal to get in touch. Please avoid
            sending sensitive personal records in an initial email.
          </p>
          <div className="hero-actions">
            <TextLink href={site.github}>GitHub</TextLink>
            <TextLink href={site.huggingFace}>Hugging Face</TextLink>
          </div>
        </div>
      </section>
      <div className="section">
        <TextLink href="/projects">Explore the work first</TextLink>
      </div>
    </div>
  );
}
