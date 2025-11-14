import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-[0_0.6px_1px_0.6px] border-solid [border-image:linear-gradient(136.85deg,#029090_19.15%,rgba(43,194,194,0.995833)_42.76%,#31D0D0_75.81%),linear-gradient(0deg,#015151,#015151)_1] text-primary-foreground hover:opacity-90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-transparent hover:bg-accent",
        secondary:
          "bg-[hsla(180,43%,90%,1)] text-primary hover:bg-[hsla(180,43%,85%,1)]",
        ghost: "hover:bg-accent",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-[18px] py-[10px] gap-[6px]",
        sm: "h-8 px-[14px] py-[8px] gap-[4px] rounded-md text-xs",
        lg: "h-12 px-[24px] py-[12px] gap-[8px] rounded-md text-base",
        icon: "h-10 w-10 p-2",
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
  loading?: boolean;
  loadingText?: string;
  onClick?: (item?: any) => void;
  icon?: any;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      onClick,
      loading,
      loadingText,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
        onClick={onClick}
      >
        {loading ? (
          <div className="flex items-center">
            <Loader2 className="w-6 h-6 animate-spin mr-1" />
            {loadingText && loadingText}
          </div>
        ) : (
          props.children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
