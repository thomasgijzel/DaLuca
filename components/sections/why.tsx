import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { usps } from "@/content/site";
import setup from "@/public/images/diensten/dj-setup-licht-geluid.png";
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
        <Reveal>
          <figure className="relative mt-4 overflow-hidden rounded-xl border border-white/[0.08]">
            <Image
              src={setup}
              alt="DJ-opstelling met twee speakers op statieven, een lichtbalk met vier spots, twee moving heads en een Pioneer DJ-controller op een zwarte booth"
              sizes="(min-width: 1280px) 1200px, 100vw"
              placeholder="blur"
              className="aspect-[4/3] w-full object-cover md:aspect-[16/7]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
            <figcaption className="absolute inset-x-6 bottom-6 flex flex-col gap-1 md:inset-x-10 md:bottom-9 md:flex-row md:items-end md:justify-between">
              <span className="text-heading text-ink-50">De eigen DJ-show</span>
              <span className="text-sm text-ink-300">Geluid, licht en moving heads · tot ±100 gasten, groter op aanvraag</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
