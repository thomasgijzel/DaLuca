import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/content/site";
import { SectionHeader } from "./section-header";

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container-site grid gap-12 md:grid-cols-12">
        <SectionHeader className="md:col-span-4" eyebrow="08 — Vragen" title="Goed om te weten." />
        <Accordion type="single" collapsible className="border-t border-white/[0.08] md:col-span-8">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
