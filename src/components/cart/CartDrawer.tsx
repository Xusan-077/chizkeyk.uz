"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/store/cart";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import { cartCount, cartTotal, formatPrice, resolveCartItem } from "@/lib/format";
import { btn, cn } from "@/lib/cn";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { ArrowLeftIcon, BagIcon, CheckIcon, CloseIcon, TelegramIcon } from "@/components/ui/Icons";
import { CheckoutForm } from "./CheckoutForm";

type Step = "cart" | "checkout" | "success";

export function CartDrawer() {
  const { locale, t, href } = useI18n();
  const { items, isOpen, close, setQuantity, removeItem, clear } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [telegramUrl, setTelegramUrl] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock body scroll; close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const handleClose = () => {
    close();
    if (step === "success") setTimeout(() => setStep("cart"), 300);
  };

  const count = cartCount(items);
  const total = cartTotal(items);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]">
          <m.button
            type="button"
            aria-label={t.common.close}
            className="absolute inset-0 bg-choco/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <m.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t.cart.title}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white outline-none"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-choco/10 px-5 py-4">
              {step === "checkout" && (
                <button type="button" onClick={() => setStep("cart")} aria-label={t.common.back} className="-ml-1 grid size-9 place-items-center rounded-full hover:bg-card">
                  <ArrowLeftIcon className="size-5" />
                </button>
              )}
              <h2 className="flex-1 text-2xl font-semibold">
                {step === "cart" && (
                  <>
                    {t.cart.title} {count > 0 && <span className="font-sans text-base text-choco-soft">({count})</span>}
                  </>
                )}
                {step === "checkout" && t.cart.checkout}
                {step === "success" && t.cart.thanks}
              </h2>
              <button type="button" onClick={handleClose} aria-label={t.common.close} className="grid size-10 place-items-center rounded-full hover:bg-card">
                <CloseIcon className="size-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              {step === "cart" &&
                (items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                    <div className="grid size-20 place-items-center rounded-full bg-butter-soft text-choco">
                      <BagIcon className="size-9" />
                    </div>
                    <p className="font-display text-xl font-semibold">{t.cart.emptyTitle}</p>
                    <p className="max-w-xs text-sm text-choco-soft">{t.cart.emptyText}</p>
                    <Link href={href("/menyu")} onClick={handleClose} className={cn(btn.base, btn.primary, btn.md, "mt-2")}>
                      {t.common.viewMenu}
                    </Link>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {items.map((item) => {
                      const line = resolveCartItem(item, locale);
                      return (
                        <li key={item.key} className="flex gap-3 rounded-3xl bg-white p-3 ring-1 ring-choco/10">
                          <Link href={href(`/menyu/${item.slug}`)} onClick={handleClose} className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-cream-deep">
                            <Image src={item.image} alt={line.name} fill sizes="80px" quality={60} className="object-cover" />
                          </Link>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start gap-2">
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-semibold">{line.name}</p>
                                <p className="text-xs text-choco-soft">{line.sizeLabel}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                aria-label={fmt(t.cart.remove, { name: line.name })}
                                className="-mt-1 -mr-1 grid size-8 place-items-center rounded-full text-choco-soft hover:bg-card-deep hover:text-berry"
                              >
                                <CloseIcon className="size-4" />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                              <QuantityStepper size="sm" value={item.quantity} min={1} onChange={(q) => setQuantity(item.key, q)} />
                              <span className="text-sm font-bold whitespace-nowrap">{formatPrice(item.price * item.quantity, locale)}</span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ))}

              {step === "checkout" && (
                <CheckoutForm
                  items={items}
                  onSuccess={(url) => {
                    setTelegramUrl(url);
                    clear();
                    setStep("success");
                  }}
                />
              )}

              {step === "success" && (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <m.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="grid size-20 place-items-center rounded-full bg-berry text-white"
                  >
                    <CheckIcon className="size-10" />
                  </m.div>
                  <p className="font-display text-2xl font-semibold">{t.cart.successTitle}</p>
                  <p className="max-w-xs text-sm text-choco-soft">{t.cart.successText}</p>
                  <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.telegram, btn.md, "mt-2")}>
                    <TelegramIcon className="size-5" /> {t.common.openTelegram}
                  </a>
                  <button type="button" onClick={handleClose} className="text-sm font-semibold text-choco-soft underline-offset-4 hover:underline">
                    {t.common.backToSite}
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {step === "cart" && items.length > 0 && (
              <div className="border-t border-choco/10 bg-white/70 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-choco-soft">{t.cart.total}</span>
                  <span className="font-display text-2xl font-semibold whitespace-nowrap">{formatPrice(total, locale)}</span>
                </div>
                <button type="button" onClick={() => setStep("checkout")} className={cn(btn.base, btn.primary, btn.lg, "w-full")}>
                  {t.cart.checkout}
                </button>
              </div>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
