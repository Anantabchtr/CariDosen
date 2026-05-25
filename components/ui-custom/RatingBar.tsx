"use client";

import { motion } from "framer-motion";
import { cn, ratingToPercent } from "@/lib/utils";

interface RatingBarProps {
  label: string;
  value: number;
  muted?: boolean;
  compact?: boolean;
}

export function RatingBar({ label, value, muted = false, compact = false }: RatingBarProps) {
  const percent = ratingToPercent(value);

  return (
    <div className={cn("space-y-1.5", compact && "space-y-1")}>
      <div className="flex items-center justify-between gap-3">
        <span className={cn("font-medium text-gray-700", compact ? "text-xs" : "text-sm")}>{label}</span>
        <span className={cn("tabular-nums font-bold", compact ? "text-xs" : "text-sm", muted ? "text-gray-400" : "text-primary")}>
          {value ? value.toFixed(1) : "-"}
        </span>
      </div>
      <div className={cn("h-2 overflow-hidden rounded-full bg-gray-100", compact && "h-1.5")}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className={cn("h-full rounded-full", muted ? "bg-gray-300" : "bg-gradient-to-r from-primary to-primary-royal")}
        />
      </div>
    </div>
  );
}
