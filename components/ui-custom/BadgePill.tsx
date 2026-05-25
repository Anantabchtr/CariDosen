import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgePillProps {
  children: ReactNode;
  tone?: "blue" | "green" | "gold" | "gray" | "red";
  className?: string;
}

const toneClasses = {
  blue: "border-primary/10 bg-surface-blue text-primary",
  green: "border-accent-green/20 bg-surface-green text-green-700",
  gold: "border-accent-gold/30 bg-surface-gold text-amber-800",
  gray: "border-border bg-gray-50 text-gray-600",
  red: "border-red-200 bg-red-50 text-red-700"
};

export function BadgePill({ children, tone = "blue", className }: BadgePillProps) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold", toneClasses[tone], className)}>
      {children}
    </span>
  );
}
