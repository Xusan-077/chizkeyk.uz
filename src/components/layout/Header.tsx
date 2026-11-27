"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useCart } from "@/store/cart";
import { cartCount } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/client";
import { fmt, LOCALES, LOCALE_META, switchLocalePath } from "@/i18n/config";
import { SITE } from "@/data/site";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, PhoneIcon, PinIcon, SearchIcon, TelegramIcon } from "@/components/ui/Icons";
import { NAV_LINKS } from "./nav";
import { LogoMark } from "./Logo";
import { LanguageSwitcher, rememberLocale } from "./LanguageSwitcher";
import { SearchDialog } from "./SearchDialog";

const circle = "grid size-12 shrink-0 place-items-center rounded-full bg-pill transition hover:bg-card-deep lg:size-14";

export function Header() {
  const { locale, t, href } = useI18n();
  const pathname = usePathname();
  const count = useCart((s) => cartCount(s.items));
  const openCart = useCart((s) => s.open);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const isActive = (path: string) => !path.includes("#") && pathname.startsWith(href(path));

  return (
    <header className="sticky top-0 z-50">
      <div className="rounded-b-[2rem] border-b border-choco/[0.06] bg-white">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6 lg:h-24">
          {/* Logo */}
          <Link href={href("/")} aria-label={t.nav.logoLabel} className="flex shrink-0 items-center gap-2.5">
            <LogoMark className="size-12 lg:size-16" />
            <span className="font-display text-xl font-semibold tracking-tight max-[380px]:hidden lg:hidden 2xl:inline">
              Chizkeyk<span className="text-berry">.uz</span>
            </span>
          </Link>

          {/* City pill */}
          <Link
            href={href("/#aloqa")}
            className="ml-2 hidden h-14 w-56 shrink-0 items-center justify-between rounded-2xl bg-pill px-4 text-[15px] transition hover:bg-card-deep xl:flex"
          >
            {t.common.city}
            <PinIcon className="size-5" />
          </Link>

          {/* Nav */}
          <nav aria-label={t.nav.primary} className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.path}>
                  <Link
                    href={href(l.path)}
                    aria-current={isActive(l.path) ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2.5 text-[15px] whitespace-nowrap transition hover:bg-pill",
                      isActive(l.path) && "bg-pill font-semibold",
                    )}
                  >
                    {t.nav[l.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2 lg:ml-0">
            {/* Phone pill: number + icon on xl, round icon button from sm */}
            <a
              href={SITE.phoneHref}
              aria-label={`${t.nav.callUs}: ${SITE.phone}`}
              className="hidden size-12 items-center justify-center rounded-full bg-pill transition hover:bg-card-deep sm:flex lg:size-14 xl:h-14 xl:w-auto xl:justify-between xl:gap-6 xl:rounded-2xl xl:px-4"
            >
              <span className="hidden text-lg font-medium whitespace-nowrap tabular-nums xl:inline">{SITE.phone}</span>
              <PhoneIcon className="size-5 lg:size-6" />
            </a>

            <button type="button" onClick={() => setSearchOpen(true)} aria-label={t.nav.search} className={cn(circle, "max-sm:hidden")}>
              <SearchIcon className="size-5 lg:size-6" />
            </button>

            <LanguageSwitcher />

            <button type="button" onClick={openCart} aria-label={fmt(t.nav.cartLabel, { n: count })} className={cn(circle, "relative")}>
              <BagIcon className="size-5 lg:size-6" />
              <AnimatePresence>
                {count > 0 && (
                  <m.span
                    key={count}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-[11px] font-bold text-white"
                  >
                    {count}
                  </m.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className={circle}
            >
              {menuOpen ? <CloseIcon className="size-5 lg:size-6" /> : <MenuIcon className="size-5 lg:size-6" />}
            </button>
          </div>
        </div>

        {/* Menu panel (hamburger) — all breakpoints */}
        <AnimatePresence>
          {menuOpen && (
            <m.div
              id="site-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mx-auto grid max-w-7xl gap-6 px-3 pt-2 pb-6 sm:px-6 md:grid-cols-[1.4fr_1fr]">
                <nav aria-label={t.nav.primary}>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {NAV_LINKS.map((l) => (
                      <li key={l.path}>
                        <Link
                          href={href(l.path)}
                          onClick={() => setMenuOpen(false)}
                          className="block rounded-2xl bg-pill px-5 py-4 font-display text-xl font-semibold transition hover:bg-card-deep"
                        >
                          {t.nav[l.key]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="flex h-14 items-center justify-between rounded-2xl bg-pill px-5 text-left text-choco-soft transition hover:bg-card-deep sm:hidden"
                  >
                    {t.search.placeholder}
                    <SearchIcon className="size-5 text-choco" />
                  </button>
                  <a href={SITE.phoneHref} className="flex h-14 items-center justify-between rounded-2xl bg-pill px-5 text-lg font-medium tabular-nums transition hover:bg-card-deep">
                    {SITE.phone}
                    <PhoneIcon className="size-5" />
                  </a>
                  <Link
                    href={href("/#aloqa")}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-14 items-center justify-between rounded-2xl bg-pill px-5 transition hover:bg-card-deep"
                  >
                    {t.common.city} · {t.common.hoursLabel}
                    <PinIcon className="size-5" />
                  </Link>
                  <div className="flex gap-2">
                    {LOCALES.map((l) => (
                      <Link
                        key={l}
                        href={switchLocalePath(pathname, l)}
                        hrefLang={l}
                        onClick={() => {
                          rememberLocale(l);
                          setMenuOpen(false);
                        }}
                        className={cn(
                          "flex h-12 flex-1 items-center justify-center rounded-full text-sm font-bold transition",
                          l === locale ? "bg-choco text-cream" : "bg-pill hover:bg-card-deep",
                        )}
                      >
                        {LOCALE_META[l].short}
                      </Link>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="grid size-12 place-items-center rounded-full bg-pill hover:bg-card-deep">
                      <TelegramIcon className="size-5 text-telegram" />
                    </a>
                    <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-12 place-items-center rounded-full bg-pill hover:bg-card-deep">
                      <InstagramIcon className="size-5" />
                    </a>
                  </div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </header>
  );
}
