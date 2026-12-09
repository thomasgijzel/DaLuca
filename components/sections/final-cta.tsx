import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { eventTypes, site } from "@/content/site";

/** Inline date check — plain GET form to /boeken, works without JS. */
export function FinalCta() {
  return (
    <section className="section">
      <div className="container-site">
        <div className="relative isolate overflow-hidden rounded-xl border border-gold-400/20 px-6 py-20 text-center md:px-16 md:py-28">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_50%_0%,rgb(204_176_106/0.18),transparent_70%)]" />
          <p className="eyebrow">Beschikbaarheid</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-display-xl text-ink-50">
            Is jouw datum <span className="text-gold-gradient">nog vrij?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lead text-ink-300">
            Check het in 30 seconden. Vrijblijvend, en {site.responseTime.toLowerCase()}.
          </p>
          <form action="/boeken" method="get" className="mx-auto mt-10 grid max-w-2xl gap-3 text-left sm:grid-cols-[1fr_1fr_auto]">
            <label className="sr-only" htmlFor="cta-date">Datum</label>
            <Input id="cta-date" name="datum" type="date" required />
            <label className="sr-only" htmlFor="cta-type">Type feest</label>
            <NativeSelect id="cta-type" name="type" defaultValue="">
              <option value="" disabled>Type feest</option>
              {eventTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </NativeSelect>
            <Button type="submit" size="lg" className="h-12">
              Check <ArrowRight />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
