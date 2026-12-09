import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Bedankt voor je aanvraag — Rick Daluca", robots: { index: false } };

export default function ThanksPage() {
  return (
    <section className="grid min-h-[80svh] place-items-center pb-24 pt-32">
      <div className="container-site max-w-2xl text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-gold-400 text-ink-950"><Check className="size-7" aria-hidden /></span>
        <h1 className="mt-8 text-display-lg text-ink-50">Top, je aanvraag is binnen.</h1>
        <p className="mt-6 text-lead text-ink-300">{site.responseTime}. Benieuwd hoe het gaat klinken? Luister alvast een set.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg"><a href={site.socials.mixcloud} target="_blank" rel="noopener noreferrer">Luister op Mixcloud</a></Button>
          <Button asChild size="lg" variant="secondary"><Link href="/">Terug naar home</Link></Button>
        </div>
      </div>
    </section>
  );
}
