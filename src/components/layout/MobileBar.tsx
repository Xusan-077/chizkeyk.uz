"use client";

import Link from "next/link";
import { useCart } from "@/store/cart";
import { useI18n } from "@/i18n/client";
import { cartCount, cartTotal, formatPrice } from "@/lib/format";
import { BagIcon, CakeIcon } from "@/components/ui/Icons";

/** Bottom sticky action bar — mobile only. */
export function MobileBar() {
  const { locale, t, href } = useI18n();
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.open);
  const count = cartCount(items);
  const total = cartTotal(items);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-choco/10 bg-white/90 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="flex gap-2">
        <Link href={href("/menyu")} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white font-semibold ring-1 ring-choco/10">
          <CakeIcon className="size-5" /> {t.nav.menu}
        </Link>
        <button
          type="button"
          onClick={openCart}
          className="flex h-12 flex-[1.6] items-center justify-center gap-2 rounded-full bg-berry px-4 font-semibold text-white active:scale-[0.98]"
        >
          <BagIcon className="size-5" />
          <span className="whitespace-nowrap">
            {t.cart.open} ({count}){count > 0 && <> • {formatPrice(total, locale)}</>}
          </span>
        </button>
      </div>
    </div>
  );
}
