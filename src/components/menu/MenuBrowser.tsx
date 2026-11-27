"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { useEffect, useState } from "react";
import type { CategorySlug, ProductTag } from "@/types";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { useI18n } from "@/i18n/client";
import { tr } from "@/i18n/config";
import { cn } from "@/lib/cn";

type TagFilter = "all" | ProductTag;

const isCategory = (v: string | null): v is CategorySlug => CATEGORIES.some((c) => c.slug === v);

/** Catalog layout: category sidebar (horizontal strip on mobile) + title, filter chips and product grid. */
export function MenuBrowser() {
  const { locale, t, href } = useI18n();
  const [cat, setCat] = useState<CategorySlug>(CATEGORIES[0].slug);
  const [tag, setTag] = useState<TagFilter>("all");

  // Read ?k= on mount (keeps the page statically prerendered).
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("k");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from URL
    if (isCategory(k)) setCat(k);
  }, []);

  // Keep the active category visible inside its scroller (sidebar or mobile strip).
  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-cat-active='true']");
    const list = el?.parentElement?.parentElement;
    if (!el || !list) return;
    const horizontal = list.scrollWidth > list.clientWidth;
    list.scrollTo({
      left: horizontal ? el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2 : 0,
      top: horizontal ? 0 : el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2,
      behavior: "smooth",
    });
  }, [cat]);

  const select = (c: CategorySlug) => {
    setCat(c);
    setTag("all");
    window.history.replaceState(null, "", href(`/menyu?k=${c}`));
  };

  const category = CATEGORIES.find((c) => c.slug === cat) ?? CATEGORIES[0];
  const inCategory = PRODUCTS.filter((p) => p.category === cat);
  const tagChips = (["hit", "yangi"] as const).filter((tg) => inCategory.some((p) => p.tags.includes(tg)));
  const products = tag === "all" ? inCategory : inCategory.filter((p) => p.tags.includes(tag));

  const chips: { value: TagFilter; label: string }[] = [
    { value: "all", label: t.menu.all },
    ...tagChips.map((tg) => ({ value: tg, label: t.tags[tg] })),
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
      {/* Sidebar */}
      <aside className="min-w-0 lg:sticky lg:top-32 lg:self-start">
        <h2 className="mb-4 font-sans text-2xl font-semibold tracking-tight lg:mb-6 lg:text-3xl">{t.catalog.title}</h2>
        <nav aria-label={t.menu.categories}>
          <ul className="catalog-scroll no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:max-h-[calc(100dvh-14rem)] lg:flex-col lg:gap-1 lg:overflow-x-visible lg:overflow-y-auto lg:px-0 lg:pr-3">
            {CATEGORIES.map((c) => {
              const active = c.slug === cat;
              return (
                <li key={c.slug} className="shrink-0">
                  <button
                    type="button"
                    data-cat-active={active}
                    aria-current={active ? "true" : undefined}
                    onClick={() => select(c.slug)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[1.4rem] border py-2 pr-5 pl-2 text-left font-semibold transition lg:gap-4 lg:py-3.5 lg:pl-4",
                      active ? "border-butter bg-butter-soft/25 text-gold" : "border-transparent bg-card hover:bg-card-deep lg:bg-transparent lg:hover:bg-card",
                    )}
                  >
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-card-deep lg:size-14">
                      <Image src={c.image} alt="" fill sizes="56px" quality={60} className="object-cover" />
                    </span>
                    <span className="whitespace-nowrap lg:text-[17px]">{tr(c.name, locale)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Products */}
      <section aria-labelledby="catalog-heading" className="min-w-0">
        <h1 id="catalog-heading" className="font-sans text-4xl font-bold tracking-tight sm:text-5xl lg:pt-2">
          {tr(category.name, locale)}
        </h1>

        <div role="tablist" className="no-scrollbar mt-6 flex gap-1 overflow-x-auto rounded-full bg-card p-1.5 lg:mt-10">
          {chips.map((chip) => {
            const active = tag === chip.value;
            return (
              <button
                key={chip.value}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTag(chip.value)}
                className={cn(
                  "h-11 shrink-0 rounded-full px-6 text-[15px] font-medium transition",
                  active ? "bg-white text-gold" : "text-choco-soft hover:text-choco",
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <m.ul
          key={`${cat}-${tag}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3"
        >
          {products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} className="h-full" />
            </li>
          ))}
        </m.ul>
      </section>
    </div>
  );
}
