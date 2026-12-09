import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/site/glow-card";
import { Reveal } from "@/components/site/reveal";
import { packages } from "@/content/site";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function Pricing() {
  return (
    <section id="pakketten" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="04 — Pakketten"
          title="Helder geregeld. Geen verrassingen."
          lead="Elk pakket begint met een persoonlijk voorgesprek. Reiskosten binnen 50 km zijn inbegrepen."
        />
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <GlowCard
                className={cn(
                  "flex h-full flex-col p-8",
                  p.featured && "border-gold-400/40 bg-gradient-to-b from-gold-400/[0.08] to-ink-900 lg:-my-4 lg:py-12",
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-heading text-ink-50">{p.name}</h3>
                  {p.featured && <Badge variant="gold">Meest gekozen</Badge>}
                </div>
                <p className="mt-3 text-ink-300">{p.description}</p>
                <p className="mt-8 font-display text-4xl font-light text-ink-50">
                  {p.priceFrom ? (
                    <>
                      <span className="mr-2 align-middle font-sans text-sm text-ink-400">vanaf</span>
                      {euro.format(p.priceFrom)}
                    </>
                  ) : (
                    "Op aanvraag"
                  )}
                </p>
                <ul className="mt-8 grid gap-3 border-t border-white/[0.08] pt-8 text-sm text-ink-300">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={p.featured ? "primary" : "secondary"} className="mt-10 w-full">
                  <Link href={`/boeken?pakket=${encodeURIComponent(p.name)}`}>Vraag {p.name} aan</Link>
                </Button>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
