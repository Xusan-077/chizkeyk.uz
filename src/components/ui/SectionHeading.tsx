import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, action, className, align = "left" }: Props) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-10",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="mb-2 text-xs font-bold tracking-[0.18em] text-berry uppercase">{eyebrow}</p>}
        <h2 className="text-3xl leading-tight font-semibold sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base text-choco-soft sm:text-lg">{description}</p>}
      </div>
      {action}
    </div>
  );
}
