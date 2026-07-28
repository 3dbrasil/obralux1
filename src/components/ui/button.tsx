import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight cursor-pointer select-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_6px_18px_-6px_color-mix(in_oklab,var(--primary)_70%,transparent)] hover:-translate-y-px hover:shadow-[0_12px_28px_-10px_color-mix(in_oklab,var(--primary)_85%,transparent)]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[0_6px_18px_-6px_color-mix(in_oklab,var(--destructive)_60%,transparent)] hover:-translate-y-px",
        outline:
          "border border-border/80 bg-card/70 backdrop-blur-md text-foreground hover:bg-card hover:border-primary/50 hover:text-primary hover:-translate-y-px",
        secondary:
          "bg-secondary text-secondary-foreground border border-border/50 hover:bg-secondary/80 hover:-translate-y-px",
        ghost: "text-foreground/80 hover:bg-muted/60 hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline rounded-none active:scale-100",
      },
      size: {
        default: "h-10 px-5 py-2 [&_svg]:size-4",
        sm: "h-8 px-3.5 text-xs gap-1.5 [&_svg]:size-3.5",
        lg: "h-12 px-8 text-[15px] [&_svg]:size-[18px]",
        icon: "h-10 w-10 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
