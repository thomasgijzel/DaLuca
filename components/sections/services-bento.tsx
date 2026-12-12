import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlowCard } from "@/components/site/glow-card";
import { Reveal } from "@/components/site/reveal";
import { services } from "@/content/site";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

const layout = ["md:col-span-7 md:row-span-2 min-h-[22rem] md:min-h-[30rem]", "md:col-span-5", "md:col-span-5 md:col-start-8", "md:col-span-12 lg:col-span-12"];

export function ServicesBento() {
  return (
    <section id="diensten" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="01 — Kies je feest"
          title="Elk feest vraagt om een andere avond."
          lead="Een bruiloft is geen bedrijfsborrel, en een verjaardag geen clubnacht. Kies je gelegenheid en zie hoe ik het aanpak."
        />
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:scroll-px-0 md:grid md:grid-cols-12 md:overflow-visible md:px-0 [scrollbar-width:none]">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06} className={cn("w-[85%] shrink-0 snap-start md:w-auto", layout[i])}>
              <GlowCard className="group h-full transition-colors hover:border-gold-400/25">
                <Link href={`/${s.slug}`} className="flex h-full min-h-60 flex-col justify-between gap-10 p-7 md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-ink-400">0{i + 1}</span>
                    <span className="grid size-10 place-items-center rounded-full border border-white/10 text-ink-300 transition-all duration-300 ease-out-expo group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-ink-950">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </div>
                  <div>
                    <p className="eyebrow text-ink-400">{s.short}</p>
                    <h3 className={cn("mt-3 text-ink-50", i === 0 ? "text-display-lg" : "text-heading")}>{s.title}</h3>
                    <p className="mt-3 max-w-md text-ink-300">{s.summary}</p>
                  </div>
                </Link>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
