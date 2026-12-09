import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { reviews } from "@/content/site";
import { SectionHeader } from "./section-header";

/** Renders only real reviews. While empty, a placeholder shows in development only. */
export function Reviews() {
  if (reviews.length === 0) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <section className="section">
        <div className="container-site">
          <div className="rounded-xl border border-dashed border-gold-400/40 p-10 text-center text-ink-300">
            <p className="eyebrow">Placeholder — alleen zichtbaar in development</p>
            <p className="mt-4">Voeg 3–10 echte reviews toe in <code className="text-gold-300">content/site.ts → reviews</code>. Deze sectie verschijnt dan automatisch.</p>
          </div>
        </div>
      </section>
    );
  }
  const [featured, ...rest] = reviews;
  return (
    <section id="reviews" className="section">
      <div className="container-site">
        <SectionHeader eyebrow="06 — Reviews" title="Wat anderen zeggen." />
        <Reveal className="mt-14">
          <figure className="max-w-4xl">
            <Quote className="size-10 text-gold-400" aria-hidden />
            <blockquote className="mt-6 font-display text-display-lg font-light text-ink-50">“{featured.quote}”</blockquote>
            <figcaption className="mt-6 text-ink-300">{featured.name} · {featured.occasion}</figcaption>
          </figure>
        </Reveal>
        {rest.length > 0 && (
          <ul className="mt-16 grid gap-4 md:grid-cols-3">
            {rest.map((r) => (
              <li key={r.name} className="surface p-7">
                <p className="leading-relaxed text-ink-50">“{r.quote}”</p>
                <p className="mt-5 text-sm text-ink-400">{r.name} · {r.occasion}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
