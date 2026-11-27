import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug, getRelatedProducts, minPrice } from "@/data/products";
import { getCategory } from "@/data/categories";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { localePath, tr } from "@/i18n/config";
import { pageAlternates } from "@/lib/seo";
import { JsonLdScript } from "@/components/layout/JsonLd";
import { ProductGallery } from "@/components/product/ProductGallery";
import { AddToCart } from "@/components/product/AddToCart";
import { ProductCard } from "@/components/product/ProductCard";
import { TagBadge } from "@/components/ui/TagBadge";
import { ArrowLeftIcon, ClockIcon, TelegramIcon, TruckIcon } from "@/components/ui/Icons";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/menyu/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const { locale } = await getI18n();
  const name = tr(product.name, locale);
  const short = tr(product.shortDescription, locale);
  const path = `/menyu/${product.slug}`;
  return {
    title: name,
    description: `${short} ${tr(product.description, locale)}`.slice(0, 160),
    alternates: pageAlternates(locale, path),
    openGraph: {
      title: `${name} | ${SITE.name}`,
      description: short,
      url: `${SITE.url}${localePath(locale, path)}`,
      images: [{ url: product.images[0], width: 1400, height: 1400, alt: name }],
    },
  };
}

export default function ProductPage({ params }: PageProps<"/[lang]/menyu/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-page pt-6 sm:pt-10" aria-busy="true">
      <div className="mb-5 h-5 w-32 animate-pulse rounded-full bg-cream-deep" />
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="aspect-square animate-pulse rounded-[2rem] bg-cream-deep" />
        <div className="space-y-4 lg:pt-4">
          <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-cream-deep" />
          <div className="h-5 w-1/2 animate-pulse rounded-full bg-cream-deep" />
          <div className="h-48 animate-pulse rounded-3xl bg-cream-deep" />
        </div>
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/[lang]/menyu/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const { locale, t } = await getI18n();
  const href = (p: string) => localePath(locale, p);
  const name = tr(product.name, locale);
  const description = tr(product.description, locale);
  const category = getCategory(product.category);
  const related = getRelatedProducts(product, 3);

  return (
    <div className="container-page pt-6 sm:pt-10">
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name,
          description,
          image: product.images,
          brand: { "@type": "Brand", name: SITE.name },
          offers: product.priceOnRequest ? undefined : {
            "@type": "AggregateOffer",
            priceCurrency: "UZS",
            lowPrice: minPrice(product),
            highPrice: Math.max(...product.sizes.map((s) => s.price)),
            offerCount: product.sizes.length,
            availability: "https://schema.org/InStock",
          },
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-choco-soft">
        <Link href={href("/menyu")} className="inline-flex items-center gap-1.5 font-semibold text-choco hover:text-berry">
          <ArrowLeftIcon className="size-4" /> {t.nav.menu}
        </Link>
        {category && (
          <>
            <span aria-hidden>/</span>
            <Link href={href(`/menyu?k=${category.slug}`)} className="hover:text-berry">
              {tr(category.name, locale)}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <ProductGallery images={product.images} alt={name} />

        <div className="lg:pt-4">
          {product.tags.length > 0 && (
            <div className="mb-3 flex gap-2">
              {product.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} labels={t.tags} />
              ))}
            </div>
          )}
          <h1 className="text-4xl leading-tight font-semibold sm:text-5xl">{name}</h1>
          <p className="mt-3 text-lg text-choco-soft">{tr(product.shortDescription, locale)}</p>

          <div className="mt-8 rounded-3xl bg-white p-5 ring-1 ring-choco/10 sm:p-6">
            <AddToCart product={product} variant="full" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 rounded-2xl bg-butter-soft px-4 py-3">
              <ClockIcon className="size-5 shrink-0" /> {t.product.freshDaily}
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-butter-soft px-4 py-3">
              <TruckIcon className="size-5 shrink-0" /> {t.product.delivery}
            </div>
          </div>

          <div className="mt-10 space-y-8">
            <section>
              <h2 className="mb-3 text-2xl font-semibold">{t.product.description}</h2>
              <p className="leading-relaxed text-choco-soft">{description}</p>
            </section>
            <section>
              <h2 className="mb-3 text-2xl font-semibold">{t.product.ingredients}</h2>
              <ul className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <li key={ing.uz} className="rounded-full bg-card px-3.5 py-1.5 text-sm">
                    {tr(ing, locale)}
                  </li>
                ))}
              </ul>
            </section>
            <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-telegram hover:underline">
              <TelegramIcon className="size-5" /> {t.product.questions}
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-6 text-3xl font-semibold">
            {t.product.related}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
