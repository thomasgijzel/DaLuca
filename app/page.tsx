import { Hero } from "@/components/sections/hero";
import { ProofStrip } from "@/components/sections/proof-strip";
import { ServicesBento } from "@/components/sections/services-bento";
import { Why } from "@/components/sections/why";
import { Process } from "@/components/sections/process";
import { Pricing } from "@/components/sections/pricing";
import { Music } from "@/components/sections/music";
import { Reviews } from "@/components/sections/reviews";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd, faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <ServicesBento />
      <Why />
      <Process />
      <Pricing />
      <Music />
      <Reviews />
      <About />
      <Faq />
      <FinalCta />
      <JsonLd data={faqSchema()} />
    </>
  );
}
