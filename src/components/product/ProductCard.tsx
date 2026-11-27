"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { TagBadge } from "@/components/ui/TagBadge";
import { TelegramIcon } from "@/components/ui/Icons";
import { QuickAdd } from "./QuickAdd";
import { askPriceLink, productPriceLabel } from "@/lib/format";
import { useI18n } from "@/i18n/client";
import { tr } from "@/i18n/config";
import { cn } from "@/lib/cn";

interface Props {
  product: Product;
  className?: string;
  sizes?: string;
}

/** Catalog card: grey card, rounded photo, name, 3-line description, price, "Batafsil" + quick add. */
export function ProductCard({ product, className, sizes }: Props) {
  const { locale, t, href: lp } = useI18n();
  const href = lp(`/menyu/${product.slug}`);
  const name = tr(product.name, locale);

  return (
    <article className={cn("group flex flex-col rounded-[1.75rem] bg-card p-3", className)}>
      <Link href={href} className="relative block aspect-[16/15] overflow-hidden rounded-[1.25rem] bg-card-deep" tabIndex={-1} aria-hidden>
        <Image
          src={product.images[0]}
          alt=""
          fill
          sizes={sizes ?? "(min-width: 1280px) 340px, (min-width: 640px) 45vw, 100vw"}
          quality={60}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.tags.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-1.5">
            {product.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} labels={t.tags} />
            ))}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="font-sans text-lg leading-snug font-semibold tracking-normal">
          <Link href={href} className="hover:text-berry focus-visible:text-berry">
            {name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-snug text-choco-soft">{tr(product.description, locale)}</p>
        <p className={cn("mt-3 font-bold whitespace-nowrap tabular-nums", product.priceOnRequest ? "text-base text-choco-soft" : "text-xl")}>
          {productPriceLabel(product, locale, t)}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <Link
            href={href}
            className="flex h-12 flex-1 items-center justify-center rounded-2xl bg-white font-medium transition hover:bg-choco hover:text-cream"
          >
            {t.product.details}
          </Link>
          {product.priceOnRequest ? (
            <a
              href={askPriceLink(name, t)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.product.askPrice}: ${name}`}
              className="grid size-12 place-items-center rounded-full bg-telegram text-white transition hover:brightness-110"
            >
              <TelegramIcon className="size-5" />
            </a>
          ) : (
            <QuickAdd product={product} className="size-12" />
          )}
        </div>
      </div>
    </article>
  );
}
