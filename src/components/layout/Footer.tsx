import Link from "next/link";
import { SITE } from "@/data/site";
import { CATEGORIES } from "@/data/categories";
import { getI18n } from "@/i18n/server";
import { localePath, tr } from "@/i18n/config";
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon, TelegramIcon } from "@/components/ui/Icons";
import { NAV_LINKS } from "./nav";
import { LogoMark } from "./Logo";

export async function Footer() {
  const { locale, t } = await getI18n();
  const href = (p: string) => localePath(locale, p);

  return (
    <footer className="mt-24 rounded-t-[2rem] bg-choco pb-28 text-cream md:pb-10">
      <div className="container-page grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={href("/")} className="flex items-center gap-3 font-display text-3xl font-semibold">
            <LogoMark className="size-12" />
            <span>
              Chizkeyk<span className="text-butter">.uz</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-cream/70">{t.footer.about}</p>
          <div className="mt-5 flex gap-2">
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20">
              <InstagramIcon className="size-5" />
            </a>
            <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="grid size-11 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20">
              <TelegramIcon className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-xs font-bold tracking-[0.18em] text-butter uppercase">{t.footer.pages}</h2>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.path}>
                <Link href={href(l.path)} className="text-cream/80 hover:text-cream">
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-xs font-bold tracking-[0.18em] text-butter uppercase">{t.footer.menu}</h2>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={href(`/menyu?k=${c.slug}`)} className="text-cream/80 hover:text-cream">
                  {tr(c.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-xs font-bold tracking-[0.18em] text-butter uppercase">{t.footer.contact}</h2>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex gap-3">
              <ClockIcon className="size-5 shrink-0 text-butter" /> {t.common.hoursLabel}
            </li>
            <li className="flex gap-3">
              <PinIcon className="size-5 shrink-0 text-butter" /> {t.common.address}
            </li>
            <li>
              <a href={SITE.phoneHref} className="flex gap-3 hover:text-cream">
                <PhoneIcon className="size-5 shrink-0 text-butter" /> {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-cream">
                <TelegramIcon className="size-5 shrink-0 text-butter" /> @{SITE.telegramUsername}
              </a>
            </li>
            <li>
              <a href={SITE.telegramChannelUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-cream">
                <TelegramIcon className="size-5 shrink-0 text-butter" /> @{SITE.telegramChannel}
              </a>
            </li>
            <li>
              <a href={SITE.telegramGroupUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-cream">
                <TelegramIcon className="size-5 shrink-0 text-butter" /> @{SITE.telegramGroup}
              </a>
            </li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-cream">
                <InstagramIcon className="size-5 shrink-0 text-butter" /> @{SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
        <p>
          © {SITE.name}. {t.footer.rights}
        </p>
        <p>{t.footer.demo}</p>
      </div>
    </footer>
  );
}
