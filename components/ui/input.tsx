import * as React from "react";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full rounded-md border border-white/[0.12] bg-white/[0.03] px-4 text-base text-ink-50 placeholder:text-ink-400 transition-colors hover:border-white/20 focus-visible:border-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/30 aria-invalid:border-danger [color-scheme:dark]";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(field, className)} {...props} />;
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(field, "h-auto min-h-32 py-3", className)} {...props} />;
}

function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return <select className={cn(field, "appearance-none bg-ink-900 pr-10", className)} {...props} />;
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("mb-2 block text-sm font-medium text-ink-50", className)} {...props} />;
}

export { Input, Textarea, NativeSelect, Label };
