import Link from "next/link";
import { getBestsellers } from "@/data/products";
import { getI18n } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

export async function Bestsellers() {
  const { locale, t } = await getI18n();
  const products = getBestsellers().slice(0, 6);
  return (
    <section className="pt-20 sm:pt-28" aria-labelledby="bestsellers-title">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.bestsellers.eyebrow}
          title={<span id="bestsellers-title">{t.bestsellers.title}</span>}
          description={t.bestsellers.description}
          action={
            <Link href={localePath(locale, "/menyu")} className="inline-flex items-center gap-2 font-semibold text-berry transition-all hover:gap-3">
              {t.common.fullMenu} <ArrowRightIcon className="size-5" />
            </Link>
          }
        />
      </div>

      <Reveal>
        <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:scroll-px-6 sm:px-6 lg:container-page lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
          {products.map((p) => (
            <li key={p.id} className="w-[72vw] max-w-xs shrink-0 snap-start sm:w-[42vw] lg:w-auto lg:max-w-none">
              <ProductCard product={p} className="h-full" sizes="(min-width: 1024px) 33vw, 72vw" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
