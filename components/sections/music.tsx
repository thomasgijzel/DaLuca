import { ArrowUpRight, Play } from "lucide-react";
import { GlowCard } from "@/components/site/glow-card";
import { Reveal } from "@/components/site/reveal";
import { InstagramIcon } from "@/components/ui/icons";
import { LiveVideo } from "@/components/site/live-video";
import { liveClips, mixes, site } from "@/content/site";
import { SectionHeader } from "./section-header";
import { Waveform } from "./waveform";

export function Music() {
  return (
    <section id="muziek" className="section border-t border-white/[0.06]">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="05 — Hoor het zelf"
            title="Hoor en zie wat je krijgt."
            lead="Mijn specialiteit: Tech House, Latin House en Moombahton. Maar op een bruiloft draai ik net zo makkelijk de grootste meezingers."
          />
          <a href={site.socials.mixcloud} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm text-gold-400 hover:underline">
            Alle sets op Mixcloud <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
        <ul className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 [scrollbar-width:none]">
          {liveClips.map((c, i) => (
            <Reveal as="li" key={c.src} delay={i * 0.08} className="w-[80%] shrink-0 snap-start md:w-auto">
              <figure>
                <LiveVideo
                  src={c.src}
                  poster={c.poster}
                  label={c.label}
                  soundToggle
                  className="aspect-[3/4] rounded-xl border border-white/[0.08]"
                >
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/80 to-transparent" />
                </LiveVideo>
                <figcaption className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-400">
                  <span className="size-1.5 rounded-full bg-gold-400" aria-hidden /> Live · {c.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.16} className="w-[80%] shrink-0 snap-start md:w-auto">
            <GlowCard className="group aspect-[3/4] h-auto">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col justify-between p-7">
                <InstagramIcon className="size-7 text-gold-400" />
                <div>
                  <p className="eyebrow text-ink-400">Meer live-beelden</p>
                  <p className="mt-3 text-heading text-ink-50">Bekijk meer clips van de dansvloer.</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm text-gold-400 group-hover:underline">
                    Volg op Instagram <ArrowUpRight className="size-4" aria-hidden />
                    <span className="sr-only"> (opent in nieuw tabblad)</span>
                  </span>
                </div>
              </a>
            </GlowCard>
          </Reveal>
        </ul>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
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
