import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LiveVideo } from "@/components/site/live-video";
import { liveClips } from "@/content/site";
import { Waveform } from "./waveform";
import { HeroTitle } from "./hero-title";

const clip = liveClips[0];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-32 md:pb-20">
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

      <div className="container-site md:grid md:grid-cols-12 md:items-end md:gap-10">
        {/* Mobile: full-bleed dimmed background. md+: portrait card beside the copy. */}
        <div className="absolute inset-0 md:relative md:inset-auto md:order-2 md:col-span-5 md:col-start-8 md:flex md:justify-end">
          <LiveVideo
            src={clip.loop!.src}
            poster={clip.loop!.poster}
            label={clip.label}
            eager
            className="size-full md:aspect-[9/16] md:h-auto md:w-[min(22rem,100%)] md:rounded-2xl md:border md:border-white/10 md:shadow-[0_40px_120px_-30px_rgb(204_176_106/0.35)] lg:w-[24rem]"
            videoClassName="opacity-40 md:opacity-100"
            controlsClassName="top-24 bottom-auto right-4 md:top-auto md:bottom-3 md:right-3"
          >
            <span className="pointer-events-none absolute left-3 top-3 hidden items-center gap-2 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-50 backdrop-blur-md md:inline-flex">
              <span className="size-1.5 rounded-full bg-red-500" /> Live
            </span>
          </LiveVideo>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30 md:hidden" />        </div>

        <div className="relative md:order-1 md:col-span-7">
          <Badge variant="status">Nu te boeken voor 2027</Badge>
          <HeroTitle />
          <p className="mt-8 max-w-[38rem] text-lead md:mt-6 text-ink-300">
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
          <ul className="mt-12 flex flex-wrap md:mt-10 gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-400">
            <li>Bruiloften</li>
            <li aria-hidden>·</li>
            <li>Bedrijfsfeesten</li>
            <li aria-hidden>·</li>
            <li>Clubs & festivals</li>
            <li aria-hidden>·</li>
            <li className="text-gold-400">Eigen show tot ±100 gasten</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
