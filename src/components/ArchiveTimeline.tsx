import Link from "next/link";
import { timelineItems } from "@/content/timeline";
import { publications } from "@/content/current";

const retainedEvents = timelineItems.filter((event) =>
  [
    "GOAT-TS public theory repo opened",
    "TensionLM experiment repo opened",
    "TS-Reasoner v0.1.0 public release",
  ].includes(event.title),
);

const milestones = [
  ...retainedEvents.map(({ date, title, body, source_url, display_note }) => ({
    date, title, body, href: source_url, kind: display_note,
  })),
  ...publications.toReversed().map((publication) => ({
    date: publication.title.startsWith("PRIME") ? "2026-08-22" : "2026-08-15",
    title: publication.title.startsWith("PRIME") ? "PRIME v1.0.0" : "Adaptive state v0.2.0",
    body: publication.summary,
    href: publication.href,
    kind: "Software deposited on Zenodo.",
  })),
];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
});

export function ArchiveTimeline() {
  return (
    <section className="archive-timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title">A few dates on record</h2>
      <p>Public milestones from the research archive. Select a date to see what was recorded.</p>
      <div className="timeline-list">
        {milestones.map((event, index) => (
          <details key={event.title} className="timeline-stop" name="archive-milestones" open={index === 0}>
            <summary>
              <time dateTime={event.date}>{dateFormat.format(new Date(event.date))}</time>
              <strong>{event.title}</strong>
            </summary>
            <div>
              <p>{event.kind}</p>
              <p>{event.body}</p>
              {event.href && <Link href={event.href}>View source <span aria-hidden="true">↗</span></Link>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
