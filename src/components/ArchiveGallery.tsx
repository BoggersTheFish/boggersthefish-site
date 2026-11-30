"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { exhibitAsset } from "@/lib/exhibits";

const stops = [
  { href: "/proof-bank", title: "Proof bank", description: "Receipts, experiments and the limits attached to each result." },
  { href: "/lineage", title: "Project lineage", description: "Trace the graph, language and systems projects through earlier versions." },
  { href: "/blog", title: "Field notes", description: "Earlier writing and snapshots from the work in progress." },
];

export function ArchiveGallery() {
  const [index, setIndex] = useState(0);
  const stop = stops[index];

  return (
    <section className="archive-exhibit" aria-label="Archive gallery">
      <div className="gallery-room">
        <Image src={exhibitAsset("gallery.webp")} alt="" width={800} height={520} sizes="(max-width: 760px) 94vw, 90vw" />
        <div className="gallery-links">
          {stops.map((item, position) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={position === index ? "true" : undefined}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                setIndex(position);
              }}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
      <div className="gallery-caption">
        <div role="status">
          <div key={stop.href}><h2>{stop.title}</h2><p>{stop.description}</p></div>
        </div>
        <Link href={stop.href} className="text-link">Open {stop.title.toLowerCase()} <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
