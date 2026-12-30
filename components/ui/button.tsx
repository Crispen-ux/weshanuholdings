import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-ink text-white shadow-sm hover:bg-teal hover:shadow-md active:translate-y-px",
        teal: "bg-teal text-white shadow-sm hover:bg-[#095c5e] hover:shadow-md active:translate-y-px",
        copper: "bg-copper text-white shadow-sm hover:bg-[#8f4418] hover:shadow-md active:translate-y-px",
        outline: "border border-ink/20 bg-white text-ink hover:border-teal/50 hover:bg-mist",
        secondary: "bg-mist text-ink hover:bg-[#e5eef0]",
        ghost: "text-ink hover:bg-ink/5",
        link: "text-ink underline underline-offset-4 hover:text-teal",
      },
      size: {
        default: "h-11 px-5 text-sm",
        sm: "h-9 rounded-md px-3.5 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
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
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
