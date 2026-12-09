"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** Surface with a gold glow that follows the cursor (CSS vars only, no re-render). */
export function GlowCard({ className, ...props }: ComponentProps<"div">) {
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return <div onPointerMove={onMove} className={cn("surface glow", className)} {...props} />;
}
