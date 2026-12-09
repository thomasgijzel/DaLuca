import type { Metadata } from "next";
import { BookingForm } from "./booking-form";
import { site } from "@/content/site";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Beschikbaarheid checken & DJ boeken — Rick Daluca",
  description: "Check in 30 seconden of Rick Daluca beschikbaar is op jouw datum. Vrijblijvend, binnen 24 uur persoonlijk antwoord.",
  alternates: { canonical: "/boeken" },
};

type Props = { searchParams: Promise<{ datum?: string; type?: string; pakket?: string }> };

export default async function BookingPage({ searchParams }: Props) {
  const initial = await searchParams;
  return (
    <section className="relative isolate pb-24 pt-32 md:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgb(204_176_106/0.14),transparent_60%)]" />
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Boeken</p>
          <h1 className="mt-5 text-display-lg text-ink-50">Is jouw datum nog vrij?</h1>
          <p className="mt-6 text-lead text-ink-300">Drie korte stappen. Vrijblijvend, en je krijgt altijd persoonlijk antwoord van mij.</p>
          <ul className="mt-10 grid gap-4 text-ink-300">
            {[site.responseTime, "Geen verplichtingen", "Persoonlijk voorgesprek inbegrepen"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-full bg-gold-400/15 text-gold-400"><Check className="size-3.5" aria-hidden /></span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-ink-400">
            Liever direct mailen? <a className="text-gold-400 underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <BookingForm initial={initial} />
        </div>
      </div>
    </section>
  );
}
