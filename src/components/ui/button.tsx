import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer active:scale-98",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-500/30 hover:from-amber-600 hover:to-yellow-600",
        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-md",
        outline:
          "border border-amber-500/30 bg-transparent text-amber-500 hover:border-amber-500 hover:bg-amber-500/10",
        secondary:
          "bg-neutral-900 border border-neutral-800 text-neutral-200 hover:bg-neutral-800 hover:text-white",
        ghost:
          "text-neutral-400 hover:bg-neutral-900 hover:text-amber-500",
        link: "text-amber-500 underline-offset-4 hover:underline",
        glass:
          "bg-neutral-950/40 backdrop-blur-md border border-amber-500/20 text-neutral-200 hover:border-amber-500 hover:bg-neutral-900/60 hover:shadow-glow shadow-amber-500/10",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-12 rounded-md px-8 text-base tracking-wide",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
