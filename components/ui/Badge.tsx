import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: "outline" | "gold" | "navy" | "tint" | "dark";
}

export default function Badge({ children, className, variant = "outline" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-medium tracking-wider uppercase font-mono transition-colors",
        {
          "border border-border-dark text-ink bg-transparent": variant === "outline",
          "bg-gold text-white border border-gold": variant === "gold",
          "bg-navy text-surface border border-navy": variant === "navy",
          "bg-gold-light/20 text-gold border border-gold/30": variant === "tint",
          "bg-dark-surface text-ink-muted border border-dark-border": variant === "dark",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
