import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { fmt, localePath } from "@/i18n/config";
import { pageAlternates } from "@/lib/seo";
import { btn, cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon, CakeIcon, SparkIcon, UsersIcon } from "@/components/ui/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.meta.aboutTitle,
    description: t.meta.aboutDescription,
    alternates: pageAlternates(locale, "/biz-haqimizda"),
    openGraph: { title: `${t.meta.aboutTitle} | ${SITE.name}`, url: `${SITE.url}${localePath(locale, "/biz-haqimizda")}` },
  };
}

const VALUE_ICONS = [SparkIcon, CakeIcon, UsersIcon];

export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const a = t.about;
  return (
    <div className="container-page pt-8 sm:pt-12">
      <header className="mx-auto max-w-3xl text-center">
        <p className="mb-2 text-xs font-bold tracking-[0.18em] text-berry uppercase">{a.eyebrow}</p>
        <h1 className="text-4xl leading-tight font-semibold sm:text-6xl">
          {a.titleStart} <em className="text-berry italic">{a.titleAccent}</em>
        </h1>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:row-span-2 sm:aspect-auto">
          <Image src={IMG.ombreCake} alt={a.img1} fill preload sizes="(min-width: 640px) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src={IMG.fondant} alt={a.img2} fill sizes="(min-width: 640px) 40vw, 100vw" quality={60} className="object-cover" />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src={IMG.brownies} alt={a.img3} fill sizes="(min-width: 640px) 40vw, 100vw" quality={60} className="object-cover" />
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-2xl space-y-5 text-lg leading-relaxed text-choco-soft">
        <p>{a.p1}</p>
        <p>{fmt(a.p2, { followers: SITE.instagramFollowers })}</p>
      </Reveal>

      <section className="mt-16" aria-labelledby="values-title">
        <h2 id="values-title" className="mb-6 text-center text-3xl font-semibold sm:text-4xl">
          {a.valuesTitle}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {a.values.map(({ title, text }, i) => {
            const Icon = VALUE_ICONS[i] ?? SparkIcon;
            return (
              <li key={title}>
                <Reveal delay={i * 0.08} className="h-full rounded-3xl bg-white p-6 ring-1 ring-choco/10">
                  <span className="grid size-12 place-items-center rounded-2xl bg-butter">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-choco-soft">{fmt(text, { customers: SITE.customers })}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-16 flex flex-col items-center gap-4 rounded-[2rem] bg-butter-soft p-8 text-center sm:p-12">
        <h2 className="text-3xl font-semibold">{a.ctaTitle}</h2>
        <p className="text-choco-soft">{fmt(a.ctaText, { hours: t.common.hoursLabel })}</p>
        <Link href={localePath(locale, "/menyu")} className={cn(btn.base, btn.primary, btn.lg)}>
          {t.common.viewMenu} <ArrowRightIcon className="size-5" />
        </Link>
      </div>
    </div>
  );
}
