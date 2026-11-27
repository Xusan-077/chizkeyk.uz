import "./globals.css";
import type { Metadata } from "next";
import { Onest, Playfair_Display } from "next/font/google";

const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin", "cyrillic"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "404 — Chizkeyk.uz",
  robots: { index: false },
};

const LINKS = [
  { href: "/uz", label: "Bosh sahifa" },
  { href: "/ru", label: "Главная" },
  { href: "/en", label: "Home" },
];

/** Unmatched URLs (outside any locale). Bypasses the [lang] layout, so it is trilingual. */
export default function GlobalNotFound() {
  return (
    <html lang="uz" className={`${onest.variable} ${playfair.variable}`}>
      <body className="grid min-h-dvh place-items-center px-4 text-center">
        <div>
          <p className="font-display text-8xl font-semibold text-berry">404</p>
          <h1 className="mt-4 text-3xl font-semibold">Sahifa topilmadi · Страница не найдена · Page not found</h1>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex h-11 items-center rounded-full bg-choco px-5 font-semibold text-cream hover:bg-choco-soft">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </body>
    </html>
  );
}
