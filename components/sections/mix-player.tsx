"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Waveform } from "./waveform";

type Props = {
  title: string;
  genre: string;
  /** Mixcloud page of this mix, e.g. https://www.mixcloud.com/rickdaluca/echoes-of-ibiza-1/ */
  url: string;
};

/** Path Mixcloud's widget expects ("/user/slug/"), or null when url is not a single mix. */
function feedFrom(url: string) {
  try {
    const { hostname, pathname } = new URL(url);
    if (!hostname.endsWith("mixcloud.com")) return null;
    const parts = pathname.split("/").filter(Boolean);
    return parts.length === 2 ? `/${parts[0]}/${parts[1]}/` : null;
  } catch {
    return null;
  }
}

/**
 * Mix card that plays in-page: the Mixcloud widget only loads after a tap,
 * so no third-party script or cookies until the visitor asks for it.
 */
export function MixPlayer({ title, genre, url }: Props) {
  const feed = feedFrom(url);
  const [open, setOpen] = useState(false);

  const visual = (
    <>
      <Waveform bars={40} />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 place-items-center rounded-full bg-gold-400 text-ink-950 shadow-[0_0_40px_-4px_rgb(204_176_106/0.6)] transition-transform duration-300 ease-out-expo group-hover:scale-110">
          <Play className="ml-0.5 size-5 fill-current" aria-hidden />
        </span>
      </span>
    </>
  );
  const box = "relative h-36 overflow-hidden rounded-lg bg-ink-950";

  return (
    <div className="p-6">
      {open && feed ? (
        <div className={box}>
          <iframe
            title={`Mixcloud-speler: ${title}`}
            src={`https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&hide_artwork=1&autoplay=1&feed=${encodeURIComponent(feed)}`}
            allow="autoplay"
            className="size-full"
          />
        </div>
      ) : feed ? (
        <button type="button" onClick={() => setOpen(true)} className={`${box} block w-full px-3 pt-6`} aria-label={`Speel ${title} af`}>
          {visual}
        </button>
      ) : (
        <a href={url} target="_blank" rel="noopener noreferrer" className={`${box} block px-3 pt-6`}>
          {visual}
          <span className="sr-only">Beluister {title} op Mixcloud (opent in nieuw tabblad)</span>
        </a>
      )}
      <p className="eyebrow mt-6 text-ink-400">{genre}</p>
      <h3 className="mt-2 text-heading text-ink-50">{title}</h3>
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-gold-400 hover:underline">
        Op Mixcloud <ArrowUpRight className="size-4" aria-hidden />
        <span className="sr-only"> (opent in nieuw tabblad)</span>
      </a>
    </div>
  );
}
