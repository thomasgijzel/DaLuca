import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,color,transform] duration-250 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gold-400 text-ink-950 hover:bg-gold-300 active:bg-gold-500 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_0_0_1px_rgb(204_176_106/0.4),0_8px_32px_-8px_rgb(204_176_106/0.45)]",
        secondary:
          "border border-white/10 bg-white/[0.04] text-ink-50 backdrop-blur-md hover:border-white/20 hover:bg-white/[0.08]",
        ghost: "text-ink-300 hover:bg-white/[0.06] hover:text-ink-50",
        link: "rounded-none px-0 text-gold-400 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-[0.9375rem]",
        lg: "h-13 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
