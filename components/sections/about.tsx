import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import portrait from "@/public/images/team/rick-daluca-portret.png";

export function About() {
  return (
    <section id="over" className="section border-t border-white/[0.06]">
      <div className="container-site grid items-center gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <figure className="surface relative aspect-square overflow-hidden">
            <Image
              src={portrait}
              alt="Zwart-witportret van Rick Daluca met zijn naam in goud erboven"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/90 to-transparent" />
            <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between">
              <span className="font-display text-7xl font-extralight text-gold-400/90">10</span>
              <span className="max-w-[12rem] text-right text-sm text-ink-300">jaar oud bij zijn eerste beat, als DJ Sunry</span>
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
          <p className="eyebrow">07 — Over Rick</p>
          <h2 className="mt-5 text-display-lg text-ink-50">Begonnen als DJ Sunry. Nooit meer gestopt.</h2>
          <div className="mt-8 grid gap-5 text-lead text-ink-300">
            <p>
              Op mijn tiende maakte ik mijn eerste beats onder de naam DJ Sunry. Jaren later is die liefde voor muziek
              alleen maar gegroeid.
            </p>
            <p>
              Tegenwoordig sta ik als Rick Daluca achter de draaitafels: op bruiloften, bedrijfsfeesten, in clubs en op
              festivals. Daarnaast produceer ik nog altijd: EDM, Moombahton, Tech en Latin House. Die tracks en
              edits neem ik mee in mijn sets, voor een vibe die je nergens anders hoort.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
