import { ReactNode, ElementType } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  dark?: boolean;
}

export default function SectionTitle({
  children,
  className,
  as: Component = "h2",
  dark = false,
}: SectionTitleProps) {
  return (
    <Component
      className={cn(
        "text-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.15] tracking-[-0.02em]",
        dark ? "text-white" : "text-ink",
        className
      )}
    >
      {children}
    </Component>
  );
}
