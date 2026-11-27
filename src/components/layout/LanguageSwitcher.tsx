"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LOCALES, LOCALE_COOKIE, LOCALE_META, switchLocalePath, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { CheckIcon, GlobeIcon } from "@/components/ui/Icons";

export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Round globe button with a UZ / RU / EN popover. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`${t.nav.language}: ${LOCALE_META[locale].label}`}
        className="flex h-12 items-center justify-center gap-1.5 rounded-full bg-pill px-3.5 transition hover:bg-card-deep lg:h-14 lg:px-4"
      >
        <GlobeIcon className="size-5 lg:size-6" />
        <span className="text-xs font-bold tracking-wide">{LOCALE_META[locale].short}</span>
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            role="menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full right-0 z-10 mt-2 w-48 rounded-2xl bg-white p-1.5 ring-1 ring-choco/10"
          >
            {LOCALES.map((l) => (
              <li key={l} role="none">
                <Link
                  role="menuitem"
                  href={switchLocalePath(pathname, l)}
                  hrefLang={l}
                  lang={l}
                  onClick={() => {
                    rememberLocale(l);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-pill",
                    l === locale && "font-bold",
                  )}
                >
                  <span className="w-7 text-xs font-bold text-choco-soft">{LOCALE_META[l].short}</span>
                  <span className="flex-1">{LOCALE_META[l].label}</span>
                  {l === locale && <CheckIcon className="size-4 text-berry" />}
                </Link>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
