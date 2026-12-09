"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { services, site } from "@/content/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#pakketten", label: "Pakketten" },
  { href: "/#muziek", label: "Muziek" },
  { href: "/#over", label: "Over" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMega(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-out-expo",
        scrolled || open ? "border-b border-white/[0.06] bg-ink-950/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Hoofdmenu" className="container-site flex h-14 items-center justify-between md:h-16">
        <Logo eager />

        {/* Desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          <li className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega"
              onClick={() => setMega((v) => !v)}
              className="inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-sm text-ink-300 transition-colors hover:text-ink-50"
            >
              Boeken voor <ChevronDown className={cn("size-3.5 transition-transform", mega && "rotate-180")} aria-hidden />
            </button>
            <div
              id="mega"
              className={cn(
                "absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-300 ease-out-expo",
                mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              <div className="surface grid grid-cols-2 gap-1 bg-ink-900/95 p-2 backdrop-blur-xl">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    onClick={() => setMega(false)}
                    className="rounded-lg p-4 transition-colors hover:bg-white/[0.05]"
                  >
                    <span className="block text-sm font-medium text-ink-50">{s.label}</span>
                    <span className="mt-1 block text-sm text-ink-400">{s.short}</span>
                  </Link>
                ))}
              </div>
            </div>
          </li>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex h-9 items-center rounded-full px-3.5 text-sm text-ink-300 transition-colors hover:text-ink-50">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/boeken">
              Check beschikbaarheid <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
          </Button>
          <Button asChild size="sm" className="sm:hidden">
            <Link href="/boeken">Boeken</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-3.5rem)] overflow-y-auto border-t border-white/[0.06] bg-ink-950 lg:hidden"
      >
        <div className="container-site flex min-h-full flex-col py-8">
          <p className="eyebrow mb-4">Boeken voor</p>
          <ul className="grid gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="surface flex min-h-16 items-center justify-between px-5 py-4"
                >
                  <span>
                    <span className="block font-display text-xl text-ink-50">{s.label}</span>
                    <span className="block text-sm text-ink-400">{s.short}</span>
                  </span>
                  <ArrowRight className="size-4 text-gold-400" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center border-b border-white/[0.06] font-display text-2xl text-ink-50">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Button asChild size="lg" className="w-full">
              <Link href="/boeken" onClick={() => setOpen(false)}>Check beschikbaarheid</Link>
            </Button>
            <p className="mt-3 text-center text-sm text-ink-400">{site.responseTime}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
