"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { exhibitAsset } from "@/lib/exhibits";

type MotionPlateProps = {
  image: string;
  film: string;
  alt: string;
  caption: string;
  playLabel: string;
  eager?: boolean;
};

export function MotionPlate({ image, film, alt, caption, playLabel, eager }: MotionPlateProps) {
  const [playing, setPlaying] = useState(false);
  const playLink = useRef<HTMLAnchorElement>(null);
  const returnButton = useRef<HTMLButtonElement>(null);
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (playing) returnButton.current?.focus({ preventScroll: true });
    else if (hasPlayed.current) playLink.current?.focus({ preventScroll: true });
  }, [playing]);
  const still = exhibitAsset(image);
  const motion = exhibitAsset(film);

  return (
    <figure className="motion-plate">
      <div className="motion-stage">
        {playing ? (
          <video aria-label={playLabel} src={motion} poster={still} controls autoPlay muted playsInline />
        ) : (
          <Image src={still} alt={alt} priority={eager} width={800} height={520} sizes="(max-width: 750px) 95vw, 63vw" />
        )}
      </div>
      <figcaption className="motion-caption">
        <span>{caption}</span>
        {playing ? (
          <button ref={returnButton} className="plate-action" onClick={() => setPlaying(false)} type="button">
            <span aria-hidden="true">×</span> Return to still
          </button>
        ) : (
          <a
            ref={playLink}
            className="plate-action"
            href={motion}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
              event.preventDefault();
              hasPlayed.current = true;
              setPlaying(true);
            }}
          >
            <span aria-hidden="true">▷</span> {playLabel}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
