"use client";

import { cn } from "@/lib/utils";

interface FilterChipsProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}

export function FilterChips({ options, value, onChange, label }: FilterChipsProps) {
  return (
    <div className="space-y-2" aria-label={label}>
      <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
              value === option
                ? "border-primary bg-primary text-white shadow-soft"
                : "border-border bg-white text-gray-600 hover:border-primary/30 hover:text-primary"
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
