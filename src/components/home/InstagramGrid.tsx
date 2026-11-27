import Image from "next/image";
import { INSTAGRAM_POSTS } from "@/data/instagram";
import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { fmt, tr } from "@/i18n/config";
import { btn, cn } from "@/lib/cn";
import { InstagramIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export async function InstagramGrid() {
  const { locale, t } = await getI18n();
  return (
    <section className="container-page pt-20 sm:pt-28" aria-labelledby="ig-title">
      <div className="mb-8 flex flex-col items-center text-center">
        <p className="mb-2 text-xs font-bold tracking-[0.18em] text-berry uppercase">{fmt(t.instagram.followers, { n: SITE.instagramFollowers })}</p>
        <h2 id="ig-title" className="text-3xl font-semibold sm:text-4xl">
          @{SITE.instagramHandle}
        </h2>
        <p className="mt-3 text-choco-soft">{t.instagram.text}</p>
      </div>
      <Reveal>
        <ul className="grid grid-cols-3 gap-2 sm:gap-4">
          {INSTAGRAM_POSTS.map((p) => {
            const alt = tr(p.alt, locale);
            return (
              <li key={p.id}>
                <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden rounded-2xl sm:rounded-3xl" aria-label={`Instagram: ${alt}`}>
                  <Image src={p.image} alt={alt} fill sizes="(min-width: 1024px) 380px, 33vw" quality={60} className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-choco/0 text-white opacity-0 transition group-hover:bg-choco/40 group-hover:opacity-100">
                    <InstagramIcon className="size-8" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
      <div className="mt-8 flex justify-center">
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.dark, btn.md)}>
          <InstagramIcon className="size-5" /> {t.instagram.follow}
        </a>
      </div>
    </section>
  );
}
