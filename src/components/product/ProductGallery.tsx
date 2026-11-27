"use client";

import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-cream-deep">
        <AnimatePresence initial={false} mode="popLayout">
          <m.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
            <Image src={images[index]} alt={alt} fill preload={index === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </m.div>
        </AnimatePresence>
      </div>
      {images.length > 1 && (
        <div className="flex gap-3" role="tablist" aria-label={t.product.images}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={fmt(t.product.imageN, { n: i + 1 })}
              onClick={() => setIndex(i)}
              className={cn(
                "relative size-20 overflow-hidden rounded-2xl ring-2 transition sm:size-24",
                i === index ? "ring-berry" : "opacity-70 ring-transparent hover:opacity-100",
              )}
            >
              <Image src={src} alt="" fill sizes="96px" quality={60} className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
