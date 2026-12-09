import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/site/glow-card";
import { Reveal } from "@/components/site/reveal";
import { Process } from "@/components/sections/process";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/lib/schema";
import { services, site } from "@/content/site";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) return {};
  return { title: s.seoTitle, description: s.seoDescription, alternates: { canonical: `/${s.slug}` }, openGraph: { title: s.seoTitle, description: s.seoDescription } };
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: `DJ ${s.label}`, description: s.seoDescription, provider: { "@id": `${site.url}/#business` }, areaServed: "NL", url: `${site.url}/${s.slug}` },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: s.label, item: `${site.url}/${s.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <section className="relative isolate overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_80%_0%,rgb(204_176_106/0.16),transparent_60%)]" />
        <div className="container-site">
          <nav aria-label="Kruimelpad" className="mb-10 flex items-center gap-1 text-sm text-ink-400">
            <Link href="/" className="hover:text-ink-50">Home</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page" className="text-ink-300">{s.label}</span>
          </nav>
          <Badge variant="gold">DJ {s.label}</Badge>
          <h1 className="mt-8 max-w-[18ch] text-display-xl text-ink-50">{s.h1}</h1>
          <p className="mt-8 max-w-[42rem] text-lead text-ink-300">{s.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={`/boeken?type=${s.eventType}`}>Check beschikbaarheid <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#pakketten">Bekijk pakketten</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {s.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <GlowCard className="h-full p-8 md:p-10">
                <span className="font-mono text-xs text-gold-400">0{i + 1}</span>
                <h2 className="mt-6 text-heading text-ink-50">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-300">{p.body}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Process />
      <Pricing />
      <Faq />
      <FinalCta />
      <JsonLd data={schema} />
    </>
  );
}
