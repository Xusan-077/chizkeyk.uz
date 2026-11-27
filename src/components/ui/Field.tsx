import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function inputClass(hasError?: boolean): string {
  return cn(
    "h-12 w-full rounded-2xl border bg-white px-4 text-base text-choco placeholder:text-choco/35 transition outline-none",
    "focus:border-choco/50 focus:ring-4 focus:ring-butter/60",
    hasError ? "border-berry" : "border-choco/15",
  );
}

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, error, hint, children, className }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-berry">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-choco-soft">{hint}</p>
      ) : null}
    </div>
  );
}
