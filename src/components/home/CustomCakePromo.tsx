import Image from "next/image";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { getI18n } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { btn, cn } from "@/lib/cn";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export async function CustomCakePromo() {
  const { locale, t } = await getI18n();
  return (
    <section className="container-page pt-20 sm:pt-28">
      <Reveal>
        <div className="relative grid overflow-hidden rounded-[2.5rem] bg-berry text-white md:grid-cols-2">
          <div aria-hidden className="absolute -top-20 -left-20 size-72 rounded-full bg-white/10" />
          <div className="relative z-10 p-7 sm:p-12">
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-butter uppercase">{t.promo.eyebrow}</p>
            <h2 className="text-3xl leading-tight font-semibold sm:text-5xl">
              {t.promo.titleStart} <em className="text-butter italic">{t.promo.titleAccent}</em> {t.promo.titleEnd}
            </h2>
            <p className="mt-4 max-w-md text-white/85">{t.promo.text}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {t.promo.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm font-medium">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/20">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Link href={localePath(locale, "/buyurtma-tort")} className={cn(btn.base, btn.lg, "mt-8 bg-cream text-choco hover:bg-white")}>
              {t.promo.cta} <ArrowRightIcon className="size-5" />
            </Link>
          </div>
          <div className="relative min-h-72 md:min-h-full">
            <Image src={IMG.weddingCake} alt={t.promo.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" quality={60} className="object-cover" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
