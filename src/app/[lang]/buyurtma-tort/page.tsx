import type { Metadata } from "next";
import Image from "next/image";
import { CustomCakeForm } from "@/components/order/CustomCakeForm";
import { IMG } from "@/lib/images";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { pageAlternates } from "@/lib/seo";
import { CakeIcon, ClockIcon, SparkIcon } from "@/components/ui/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.meta.cakeTitle,
    description: t.meta.cakeDescription,
    alternates: pageAlternates(locale, "/buyurtma-tort"),
    openGraph: { title: `${t.nav.customCake} | ${SITE.name}`, url: `${SITE.url}${localePath(locale, "/buyurtma-tort")}` },
  };
}

const STEP_ICONS = [SparkIcon, ClockIcon, CakeIcon];

export default async function CustomCakePage() {
  const { t } = await getI18n();
  return (
    <div className="container-page pt-8 sm:pt-12">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.18em] text-berry uppercase">{t.cake.eyebrow}</p>
          <h1 className="text-4xl leading-tight font-semibold sm:text-6xl">
            {t.cake.titleStart} <em className="text-berry italic">{t.cake.titleAccent}</em>
          </h1>
          <p className="mt-4 text-choco-soft sm:text-lg">{t.cake.text}</p>

          <ol className="mt-8 grid gap-3">
            {t.cake.steps.map(({ title, text }, i) => {
              const Icon = STEP_ICONS[i] ?? SparkIcon;
              return (
                <li key={title} className="flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-choco/10">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-butter-soft">
                    <Icon className="size-6" />
                  </span>
                  <span>
                    <b className="block">
                      {i + 1}. {title}
                    </b>
                    <span className="text-sm text-choco-soft">{text}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[2rem] lg:block">
            <Image src={IMG.ombreCake} alt={t.cake.imageAlt} fill sizes="40vw" quality={60} className="object-cover" />
          </div>
        </div>

        <div className="rounded-[2rem] bg-card p-5 sm:p-8">
          <h2 className="mb-6 text-2xl font-semibold">{t.cake.formTitle}</h2>
          <CustomCakeForm />
        </div>
      </div>
    </div>
  );
}
