import type { ProductTag } from "@/types";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/i18n/dictionaries/uz";

const STYLES: Record<ProductTag, string> = {
  hit: "bg-berry text-white",
  yangi: "bg-butter text-choco",
};

export function TagBadge({ tag, labels, className }: { tag: ProductTag; labels: Dictionary["tags"]; className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase",
        STYLES[tag],
        className,
      )}
    >
      {labels[tag]}
    </span>
  );
}
