"use client";

import { cn } from "@/lib/utils";

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  label,
  dark = false,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  dark?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt)}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition",
              active
                ? "bg-brand-gradient text-white shadow-md"
                : dark
                  ? "border border-white/15 text-slate-300 hover:border-white/40 hover:text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-brand-indigo hover:text-brand-indigo",
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
