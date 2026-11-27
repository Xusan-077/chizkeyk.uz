import Image from "next/image";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

export async function CoffeeBar() {
  const { locale, t } = await getI18n();
  const href = localePath(locale, "/menyu?k=ichimliklar");
  const drinks = [
    { name: t.coffee.coffee, note: t.coffee.coffeeNote, image: IMG.coffeeCups },
    { name: t.coffee.matcha, note: t.coffee.matchaNote, image: IMG.matcha },
    { name: t.coffee.tea, note: t.coffee.teaNote, image: IMG.icedTea },
  ];
  return (
    <section className="container-page pt-20 sm:pt-28" aria-labelledby="coffee-title">
      <SectionHeading
        eyebrow={t.coffee.eyebrow}
        title={<span id="coffee-title">{t.coffee.title}</span>}
        description={t.coffee.description}
        action={
          <Link href={href} className="inline-flex items-center gap-2 font-semibold text-berry transition-all hover:gap-3">
            {t.coffee.link} <ArrowRightIcon className="size-5" />
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {drinks.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.08}>
            <Link href={href} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[3/4]">
              <Image src={d.image} alt={d.name} fill sizes="(min-width: 640px) 33vw, 100vw" quality={60} className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-choco/80 p-4 text-cream">
                <h3 className="text-3xl font-semibold">{d.name}</h3>
                <p className="mt-1 text-sm text-cream/80">{d.note}</p>
                <p className="mt-3 inline-block rounded-full bg-cream/15 px-3 py-1 text-sm font-semibold backdrop-blur">
                  {SITE.barHours.open}–{SITE.barHours.close}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
