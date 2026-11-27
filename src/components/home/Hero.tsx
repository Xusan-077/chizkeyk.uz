import Image from "next/image";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { fmt, localePath } from "@/i18n/config";
import { btn, cn } from "@/lib/cn";
import { ArrowRightIcon, StarIcon, TelegramIcon } from "@/components/ui/Icons";

export async function Hero() {
  const { locale, t } = await getI18n();
  const [badge1, ...badgeRest] = t.hero.freshBadge.split(" ");

  return (
    <section className="relative overflow-hidden">
      <div className="container-page relative grid items-center gap-8 pt-6 pb-12 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pt-10 md:pb-16">
        {/* Image first on mobile — food sells */}
        <div className="relative md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] sm:aspect-[5/5] md:aspect-[4/5]">
            <Image src={IMG.strawberryLayer} alt={t.hero.imageAlt} fill preload sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>

          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 backdrop-blur sm:left-6">
            <div className="flex text-berry">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="size-4" />
              ))}
            </div>
            <p className="text-sm leading-tight">
              <b className="block">{fmt(t.hero.customers, { n: SITE.customers })}</b>
              <span className="text-choco-soft">{t.hero.chose}</span>
            </p>
          </div>

          <div className="absolute -top-3 -right-1 grid size-24 rotate-12 place-items-center rounded-full bg-butter p-2 text-center font-display text-sm leading-tight font-semibold text-choco sm:size-28 sm:text-base md:-right-4">
            <span>
              {badge1}
              <br />
              {badgeRest.join(" ")}
            </span>
          </div>
        </div>

        <div className="md:order-1">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold tracking-wide text-choco-soft ring-1 ring-choco/10">
            <span className="size-2 rounded-full bg-berry" /> {t.common.tagline}
          </p>
          <h1 className="text-[2.6rem] leading-[1.04] font-semibold sm:text-6xl lg:text-7xl">
            {t.hero.titleStart} <em className="font-medium text-berry italic">{t.hero.titleAccent}</em> {t.hero.titleEnd}
          </h1>
          <p className="mt-5 text-base font-medium text-choco-soft sm:text-lg">
            {t.hero.sub} • <span className="whitespace-nowrap">{SITE.hours.open}–{SITE.hours.close}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={localePath(locale, "/menyu")} className={cn(btn.base, btn.primary, btn.lg)}>
              {t.common.viewMenu} <ArrowRightIcon className="size-5" />
            </Link>
            <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.outline, btn.lg)}>
              <TelegramIcon className="size-5 text-telegram" /> {t.common.orderTelegram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
