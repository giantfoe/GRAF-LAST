import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-2 border-blue-500 bg-transparent text-white hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] active:scale-95",
        solid:
          "border-2 border-blue-500 bg-blue-600 text-white hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] active:scale-95",
        ghost:
          "border-2 border-transparent bg-transparent text-white hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] active:scale-95",
      },
      size: {
        default: "h-12 px-8 py-3",
        sm: "h-10 px-6 py-2 text-xs",
        lg: "h-14 px-10 py-4 text-base",
        icon: "h-12 w-12",
      },
      neon: {
        true: "",
        false: "border-gray-300 text-gray-700 hover:shadow-none hover:bg-gray-100",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      neon: true,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, neon, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, neon, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
