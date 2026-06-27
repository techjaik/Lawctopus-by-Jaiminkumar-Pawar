"use client";

import { useCounter } from "@/hooks/useCounter";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  duration = 1.5,
  className,
}: AnimatedCounterProps) {
  const ref = useCounter(value, duration, suffix);

  return (
    <span ref={ref} className={cn("font-mono font-bold tracking-tight", className)}>
      0{suffix}
    </span>
  );
}
