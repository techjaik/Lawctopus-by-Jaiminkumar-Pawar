import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  dark?: boolean;
}

export default function Divider({ className, dark = false }: DividerProps) {
  return (
    <hr
      className={cn(
        "border-t border-0",
        dark ? "border-dark-border" : "border-border-custom",
        className
      )}
    />
  );
}
