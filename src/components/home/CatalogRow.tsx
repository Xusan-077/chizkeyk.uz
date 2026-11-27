"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";

export interface CatalogItem {
  key: string;
  href: string;
  name: string;
  image: string;
}

interface Props {
  title: string;
  prevLabel: string;
  nextLabel: string;
  items: CatalogItem[];
}

const arrow =
  "grid size-12 shrink-0 place-items-center rounded-full bg-pill transition hover:bg-card-deep disabled:cursor-default disabled:opacity-40 disabled:hover:bg-pill";

export function CatalogRow({ title, prevLabel, nextLabel, items }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 260), behavior: "smooth" });
  };

  return (
    <div className="container-page">
      <div>
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-5">
          <h2 id="catalog-title" className="font-sans text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label={prevLabel} className={arrow}>
              <ArrowLeftIcon className="size-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label={nextLabel} className={arrow}>
              <ArrowRightIcon className="size-5" />
            </button>
          </div>
        </div>

        <ul ref={ref} onScroll={update} className="no-scrollbar -mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-1">
          {items.map((item) => (
            <li key={item.key} className="shrink-0 snap-start">
              <Link
                href={item.href}
                className="group flex h-24 items-center gap-4 rounded-3xl bg-pill py-3 pr-7 pl-3 transition hover:bg-card-deep sm:h-28 sm:pr-9"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-white sm:size-[4.5rem]">
                  <Image src={item.image} alt="" fill sizes="72px" quality={60} className="object-cover transition duration-500 group-hover:scale-110" />
                </span>
                <span className="text-base font-bold whitespace-nowrap sm:text-lg">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
