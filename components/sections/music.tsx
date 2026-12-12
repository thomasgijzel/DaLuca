import { ArrowUpRight } from "lucide-react";
import { GlowCard } from "@/components/site/glow-card";
import { Reveal } from "@/components/site/reveal";
import { InstagramIcon } from "@/components/ui/icons";
import { LiveVideo } from "@/components/site/live-video";
import { liveClips, mixes, site } from "@/content/site";
import { SectionHeader } from "./section-header";
import { MixPlayer } from "./mix-player";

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
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            {[
              { href: site.socials.mixcloud, label: "Alle sets op Mixcloud" },
              { href: site.socials.soundcloud, label: "Volg op SoundCloud" },
            ].map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-gold-400 hover:underline">
                {l.label} <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only"> (opent in nieuw tabblad)</span>
              </a>
            ))}
          </div>
        </div>
        <ul className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:scroll-px-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 [scrollbar-width:none]">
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
                <MixPlayer title={m.title} genre={m.genre} url={m.url} />
              </GlowCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
