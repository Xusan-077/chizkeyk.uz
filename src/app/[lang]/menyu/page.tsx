import type { Metadata } from "next";
import Link from "next/link";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { pageAlternates } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.meta.menuTitle,
    description: t.meta.menuDescription,
    alternates: pageAlternates(locale, "/menyu"),
    openGraph: { title: `${t.catalog.title} | ${SITE.name}`, url: `${SITE.url}${localePath(locale, "/menyu")}` },
  };
}

export default async function MenuPage() {
  const { locale, t } = await getI18n();
  return (
    <div className="container-page max-w-7xl pt-6 sm:pt-8">
      <nav aria-label="Breadcrumb" className="mb-6 lg:mb-8">
        <ol className="flex flex-wrap gap-2 text-[15px]">
          <li>
            <Link href={localePath(locale, "/")} className="inline-flex h-10 items-center rounded-2xl bg-card px-4 text-choco-soft transition hover:bg-card-deep hover:text-choco">
              {t.common.home}
            </Link>
          </li>
          <li>
            <span aria-current="page" className="inline-flex h-10 items-center rounded-2xl bg-card px-4">
              {t.catalog.title}
            </span>
          </li>
        </ol>
      </nav>
      <MenuBrowser />
    </div>
  );
}
