"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { PRODUCTS, getBestsellers } from "@/data/products";
import { tr } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { productPriceLabel } from "@/lib/format";
import { CloseIcon, SearchIcon } from "@/components/ui/Icons";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ'ʻʼ‘’`]/g, "");

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale, t, href } = useI18n();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(id);
    };
  }, [open, onClose]);

  const q = normalize(deferred.trim());
  // Match in every language so "чизкейк", "cheesecake" and "chizkeyk" all work.
  const results = q
    ? PRODUCTS.filter((p) =>
        [...Object.values(p.name), ...Object.values(p.shortDescription)].some((v) => normalize(v).includes(q)),
      ).slice(0, 8)
    : getBestsellers().slice(0, 6);

  const close = () => {
    setQuery("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-3 sm:pt-20">
          <m.button
            type="button"
            aria-label={t.common.close}
            className="absolute inset-0 bg-choco/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={t.search.title}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl overflow-hidden rounded-[2rem] bg-white"
          >
            <div className="flex items-center gap-3 border-b border-choco/10 px-5">
              <SearchIcon className="size-5 shrink-0 text-choco-soft" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.placeholder}
                aria-label={t.search.title}
                className="h-16 flex-1 bg-transparent text-base outline-none placeholder:text-choco/40"
              />
              <button type="button" onClick={close} aria-label={t.common.close} className="grid size-10 place-items-center rounded-full bg-pill hover:bg-card-deep">
                <CloseIcon className="size-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {!q && <p className="px-3 pt-2 pb-1 text-xs font-bold tracking-[0.14em] text-choco-soft uppercase">{t.search.hint}</p>}
              {results.length === 0 ? (
                <p className="px-3 py-10 text-center text-choco-soft">{t.search.empty}</p>
              ) : (
                <ul>
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link href={href(`/menyu/${p.slug}`)} onClick={close} className="flex items-center gap-4 rounded-2xl p-2.5 transition hover:bg-pill">
                        <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-cream-deep">
                          <Image src={p.images[0]} alt="" fill sizes="56px" quality={60} className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">{tr(p.name, locale)}</span>
                          <span className="block truncate text-sm text-choco-soft">{tr(p.shortDescription, locale)}</span>
                        </span>
                        <span className="text-sm font-semibold whitespace-nowrap">
                          {productPriceLabel(p, locale, t)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
