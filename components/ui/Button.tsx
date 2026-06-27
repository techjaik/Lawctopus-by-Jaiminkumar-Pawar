import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "gold" | "dark";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  pulse = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center font-sans font-medium tracking-wide transition-all duration-300 select-none active:scale-[0.98] cursor-pointer rounded-[2px]",
        {
          // Sizes
          "px-4 py-2 text-xs": size === "sm",
          "px-6 py-3 text-sm": size === "md",
          "px-8 py-4 text-base": size === "lg",

          // Variants
          "bg-navy text-surface border border-navy hover:bg-gold hover:border-gold hover:text-navy": variant === "primary",
          "border border-border-dark text-ink hover:border-gold hover:text-gold bg-transparent": variant === "secondary",
          "text-ink hover:text-gold bg-transparent px-0 py-0 border-0": variant === "ghost",
          "bg-gold text-navy font-semibold border border-gold hover:bg-navy hover:text-surface hover:border-navy": variant === "gold",
          "bg-dark-surface text-surface border border-dark-border hover:bg-gold hover:text-navy hover:border-gold": variant === "dark",
        },
        pulse && "after:absolute after:inset-0 after:border-2 after:border-gold/60 after:animate-ping after:rounded-[2px] after:pointer-events-none",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
