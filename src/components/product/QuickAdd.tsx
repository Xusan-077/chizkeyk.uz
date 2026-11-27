"use client";

import type { Product } from "@/types";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";
import { useI18n } from "@/i18n/client";
import { fmt, tr } from "@/i18n/config";
import { PlusIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/** One-tap add of the default (first) size — used on compact bestseller cards. */
export function QuickAdd({ product, className }: { product: Product; className?: string }) {
  const { locale, t } = useI18n();
  const addItem = useCart((s) => s.addItem);
  const show = useToast((s) => s.show);
  const size = product.sizes[0];
  const name = tr(product.name, locale);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(product, size, 1);
        show(fmt(t.product.addedSize, { name, size: tr(size.label, locale) }));
      }}
      aria-label={fmt(t.product.addAria, { name })}
      className={cn(
        "grid size-11 place-items-center rounded-full bg-berry text-white transition hover:bg-berry-dark active:scale-95",
        className,
      )}
    >
      <PlusIcon className="size-5" />
    </button>
  );
}
