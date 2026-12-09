import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full font-mono text-xs uppercase tracking-[0.12em]",
  {
    variants: {
      variant: {
        outline: "border border-white/10 bg-white/[0.03] px-3 py-1.5 text-ink-300 backdrop-blur-md",
        gold: "border border-gold-400/30 bg-gold-400/10 px-3 py-1.5 text-gold-300",
        status: "border border-white/10 bg-ink-950/60 px-3 py-1.5 text-ink-50 backdrop-blur-md",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

function Badge({ className, variant, children, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {variant === "status" && <span aria-hidden className="size-1.5 rounded-full bg-success animate-pulse-dot" />}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
