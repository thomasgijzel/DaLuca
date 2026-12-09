import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

export function SectionHeader({ eyebrow, title, lead, align = "left", className }: { eyebrow: string; title: React.ReactNode; lead?: string; align?: "left" | "center"; className?: string }) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 text-display-lg text-ink-50">{title}</h2>
      {lead && <p className={cn("mt-6 max-w-[60ch] text-lead text-ink-300", align === "center" && "mx-auto")}>{lead}</p>}
    </Reveal>
  );
}
