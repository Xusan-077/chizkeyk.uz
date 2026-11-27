"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";
import { useI18n } from "@/i18n/client";
import { fmt, tr } from "@/i18n/config";
import { askPriceLink, formatPrice, formatWeight } from "@/lib/format";
import { btn, cn } from "@/lib/cn";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { BagIcon, PlusIcon, TelegramIcon } from "@/components/ui/Icons";

interface Props {
  product: Product;
  variant?: "card" | "full";
}

/** Size selector + quantity + add button. Used on menu cards and product page. */
export function AddToCart({ product, variant = "card" }: Props) {
  const { locale, t } = useI18n();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [qty, setQty] = useState(1);
  const addItem = useCart((s) => s.addItem);
  const showToast = useToast((s) => s.show);

  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const hasOptions = product.sizes.length > 1;
  const full = variant === "full";
  const name = tr(product.name, locale);

  if (product.priceOnRequest) {
    return (
      <div className={cn("flex flex-col", full ? "gap-4" : "gap-2")}>
        {full && <p className="text-xl font-semibold text-choco-soft">{t.product.priceOnRequest}</p>}
        <a
          href={askPriceLink(name, t)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btn.base, "bg-telegram text-white hover:brightness-110", full ? btn.lg : "h-10 px-4 text-sm")}
        >
          <TelegramIcon className="size-5" /> {t.product.askPrice}
        </a>
      </div>
    );
  }

  const handleAdd = () => {
    addItem(product, size, qty);
    showToast(fmt(t.product.added, { name }));
    setQty(1);
  };

  return (
    <div className={cn("flex flex-col", full ? "gap-6" : "gap-3")}>
      {hasOptions && (
        <fieldset>
          <legend className={cn("font-semibold", full ? "mb-3 text-sm" : "sr-only")}>{t.product.chooseSize}</legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const active = s.id === sizeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSizeId(s.id)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border text-left transition",
                    full ? "px-4 py-2.5" : "px-3 py-1.5 text-xs",
                    active ? "border-choco bg-choco text-cream" : "border-choco/15 bg-white text-choco hover:border-choco/40",
                  )}
                >
                  <span className="font-semibold">{tr(s.label, locale)}</span>
                  {full && (
                    <span className={cn("block text-xs", active ? "text-cream/75" : "text-choco-soft")}>{formatPrice(s.price, locale)}</span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {full && (
        <p className="font-display text-3xl font-semibold whitespace-nowrap">
          {formatPrice(size.price * qty, locale)}
          {size.weight && <span className="ml-2 font-sans text-sm font-medium text-choco-soft">/ {formatWeight(size.weight, locale)}</span>}
        </p>
      )}

      <div className="flex items-center gap-2">
        {!full && <p className="mr-auto text-base font-bold whitespace-nowrap">{formatPrice(size.price, locale)}</p>}
        <QuantityStepper value={qty} onChange={setQty} size={full ? "md" : "sm"} />
        <button
          type="button"
          onClick={handleAdd}
          className={cn(btn.base, btn.primary, full ? cn(btn.lg, "flex-1") : "size-9")}
          aria-label={fmt(t.product.addAria, { name })}
        >
          {full ? (
            <>
              <BagIcon className="size-5" /> {t.product.addToCart}
            </>
          ) : (
            <PlusIcon className="size-5" />
          )}
        </button>
      </div>
    </div>
  );
}
