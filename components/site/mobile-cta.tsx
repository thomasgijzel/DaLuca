"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Thumb-zone CTA bar on mobile, appears after scrolling past most of the hero. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const secondary = site.whatsapp
    ? { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", icon: <WhatsappIcon className="size-5" /> }
    : { href: `mailto:${site.email}`, label: "E-mail", icon: <Mail className="size-5" /> };

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-ink-950/85 px-4 pt-3 backdrop-blur-xl transition-transform duration-500 ease-out-expo md:hidden",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        show ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!show}
    >
      <div className="flex gap-2">
        <Button asChild variant="secondary" size="lg" className="px-4" tabIndex={show ? 0 : -1}>
          <a href={secondary.href} aria-label={secondary.label}>{secondary.icon}</a>
        </Button>
        <Button asChild size="lg" className="flex-1" tabIndex={show ? 0 : -1}>
          <Link href="/boeken">Check beschikbaarheid</Link>
        </Button>
      </div>
    </div>
  );
}
