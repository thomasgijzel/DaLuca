import { Reveal } from "@/components/site/reveal";
import { usps } from "@/content/site";
import { SectionHeader } from "./section-header";

export function Why() {
  return (
    <section className="section border-t border-white/[0.06]">
      <div className="container-site">
        <SectionHeader eyebrow="02 — Waarom Rick" title={<>Geen playlist. <span className="text-gold-gradient">Een avond die klopt.</span></>} />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {usps.map((u, i) => (
            <Reveal as="li" key={u.title} delay={i * 0.08} className="bg-ink-950 p-8 md:p-10">
              <span className="font-display text-6xl font-extralight text-gold-400/80">{u.kicker}</span>
              <h3 className="mt-8 text-heading text-ink-50">{u.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-300">{u.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
