"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect } from "react";
import { useToast } from "@/store/toast";
import { useCart } from "@/store/cart";
import { useI18n } from "@/i18n/client";
import { CheckIcon } from "./Icons";

export function Toast() {
  const { t } = useI18n();
  const { message, id, hide } = useToast();
  const openCart = useCart((s) => s.open);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(hide, 2600);
    return () => clearTimeout(timer);
  }, [message, id, hide]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {message && (
          <m.div
            key={id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-choco py-2 pr-2 pl-4 text-sm text-cream"
          >
            <span className="grid size-6 place-items-center rounded-full bg-berry">
              <CheckIcon className="size-4" />
            </span>
            <span className="font-medium">{message}</span>
            <button
              type="button"
              onClick={() => {
                hide();
                openCart();
              }}
              className="rounded-full bg-cream/15 px-3 py-1.5 font-semibold transition hover:bg-cream/25"
            >
              {t.cart.open}
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
