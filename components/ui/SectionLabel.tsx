import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export default function SectionLabel({ children, className, dark = false }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "block font-sans text-[11px] font-bold tracking-[0.15em] uppercase mb-4",
        dark ? "text-gold" : "text-gold",
        className
      )}
    >
      {children}
    </span>
  );
}
