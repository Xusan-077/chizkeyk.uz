"use client";

import { MinusIcon, PlusIcon } from "./Icons";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/client";

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QuantityStepper({ value, onChange, min = 1, max = 99, size = "md", className }: Props) {
  const { t } = useI18n();
  const box = size === "sm" ? "size-9" : "size-11";
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-choco/15 bg-white",
        size === "sm" ? "h-9" : "h-11",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t.common.decrease}
        className={cn("grid place-items-center rounded-full transition hover:bg-card disabled:opacity-40", box)}
      >
        <MinusIcon className="size-4" />
      </button>
      <span className="min-w-6 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={t.common.increase}
        className={cn("grid place-items-center rounded-full transition hover:bg-card disabled:opacity-40", box)}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}
