import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wordmark echoing the logo: thin geometric caps in brand gold. Swap for SVG logo when supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Rick Daluca — home" className={cn("group inline-flex flex-col leading-none", className)}>
      <span className="font-display text-[1.15rem] font-light uppercase tracking-[0.22em] text-gold-400 transition-colors group-hover:text-gold-300">
        Rick Daluca
      </span>
      <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink-400">Allround DJ</span>
    </Link>
  );
}
