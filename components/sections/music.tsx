import { ArrowUpRight, Play } from "lucide-react";
import { GlowCard } from "@/components/site/glow-card";
import { Reveal } from "@/components/site/reveal";
import { mixes, site } from "@/content/site";
import { SectionHeader } from "./section-header";
import { Waveform } from "./waveform";

export function Music() {
  return (
    <section id="muziek" className="section border-t border-white/[0.06]">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="05 — Hoor het zelf"
            title="Hoor wat je krijgt."
            lead="Mijn specialiteit: Tech House, Latin House en Moombahton. Maar op een bruiloft draai ik net zo makkelijk de grootste meezingers."
          />
          <a href={site.socials.mixcloud} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm text-gold-400 hover:underline">
            Alle sets op Mixcloud <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {mixes.map((m, i) => (
            <Reveal as="li" key={m.title} delay={i * 0.08}>
              <GlowCard className="group overflow-hidden">
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="block p-6">
                  <div className="relative h-36 overflow-hidden rounded-lg bg-ink-950 px-3 pt-6">
                    <Waveform bars={40} />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-14 place-items-center rounded-full bg-gold-400 text-ink-950 shadow-[0_0_40px_-4px_rgb(204_176_106/0.6)] transition-transform duration-300 ease-out-expo group-hover:scale-110">
                        <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                      </span>
                    </span>
                  </div>
                  <p className="eyebrow mt-6 text-ink-400">{m.genre}</p>
                  <h3 className="mt-2 text-heading text-ink-50">
                    {m.title}
                    <span className="sr-only"> (opent Mixcloud in nieuw tabblad)</span>
                  </h3>
                </a>
              </GlowCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
