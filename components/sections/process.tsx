import { Reveal } from "@/components/site/reveal";
import { steps } from "@/content/site";
import { SectionHeader } from "./section-header";

export function Process() {
  return (
    <section className="section bg-ink-900/40">
      <div className="container-site">
        <SectionHeader eyebrow="03 — Hoe het werkt" title="Van aanvraag tot afterparty, in vier stappen." />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          <span aria-hidden className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold-400/60 via-white/10 to-transparent md:left-0 md:top-[19px] md:h-px md:w-full md:bg-gradient-to-r" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative pl-16 md:pl-0 md:pt-16">
              <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-gold-400/40 bg-ink-950 font-mono text-sm text-gold-400">
                {i + 1}
              </span>
              <h3 className="text-heading text-ink-50">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-300">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
