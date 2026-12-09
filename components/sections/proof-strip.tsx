import { venues } from "@/content/site";

export function ProofStrip() {
  const row = [...venues, ...venues];
  return (
    <section aria-label="Gedraaid bij" className="border-y border-white/[0.06] py-8">
      <div className="container-site flex items-center gap-8">
        <p className="eyebrow hidden shrink-0 text-ink-400 md:block">Gedraaid bij o.a.</p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <ul className="flex w-max animate-marquee gap-14 hover:[animation-play-state:paused]">
            {row.map((v, i) => (
              <li key={i} aria-hidden={i >= venues.length} className="whitespace-nowrap font-display text-xl font-light text-ink-300">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
