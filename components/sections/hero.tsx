import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Waveform } from "./waveform";
import { HeroTitle } from "./hero-title";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-32 md:pb-20">
      {/* Atmosphere: replace/extend with <video poster> once footage is supplied */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_0%,rgb(204_176_106/0.22),transparent_60%)]" />
        <div className="absolute -top-1/3 left-1/2 h-[140%] w-[38rem] -translate-x-1/2 rotate-[18deg] bg-gradient-to-b from-gold-300/15 via-gold-400/5 to-transparent blur-3xl" />
        <div className="absolute -top-1/3 left-[20%] h-[120%] w-[18rem] -rotate-[14deg] bg-gradient-to-b from-gold-200/10 to-transparent blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-[42%] px-2 opacity-60 [mask-image:linear-gradient(to_top,black,transparent)]">
          <Waveform bars={96} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="container-site">
        <Badge variant="status">Nu te boeken voor 2027</Badge>
        <HeroTitle />
        <p className="mt-8 max-w-[38rem] text-lead text-ink-300">
          Allround DJ & producer voor bruiloften, bedrijfsfeesten en events. Ik lees de zaal, stem elke set af op
          jouw publiek en neem desgewenst mijn eigen licht en geluid mee.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/boeken">
              Check beschikbaarheid <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#muziek">
              <Play className="fill-current" /> Luister een set
            </Link>
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-400">
          <li>Bruiloften</li>
          <li aria-hidden>·</li>
          <li>Bedrijfsfeesten</li>
          <li aria-hidden>·</li>
          <li>Clubs & festivals</li>
          <li aria-hidden>·</li>
          <li className="text-gold-400">Eigen show tot ±100 gasten</li>
        </ul>
      </div>
    </section>
  );
}
