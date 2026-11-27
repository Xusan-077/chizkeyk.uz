import type { Metadata, Viewport } from "next";
import { Onest, Playfair_Display } from "next/font/google";
import "../globals.css";
import { SITE } from "@/data/site";
import { LOCALES, LOCALE_META } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { I18nProvider } from "@/i18n/client";
import { pageAlternates } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { TelegramFab } from "@/components/layout/TelegramFab";
import { BakeryJsonLd } from "@/components/layout/JsonLd";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartHydrator } from "@/components/cart/CartHydrator";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Toast } from "@/components/ui/Toast";
import { IntroSplash, introScript } from "@/components/layout/IntroSplash";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.homeTitle, template: `%s | ${SITE.name}` },
    description: t.meta.description,
    applicationName: SITE.name,
    alternates: pageAlternates(locale, "/"),
    openGraph: {
      type: "website",
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
      siteName: SITE.name,
      url: `${SITE.url}/${locale}`,
      title: t.meta.homeTitle,
      description: t.meta.description,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();

  return (
    <html lang={LOCALE_META[locale].htmlLang} data-scroll-behavior="smooth" className={`${onest.variable} ${playfair.variable}`}>
      <body className="min-h-dvh">
        <BakeryJsonLd />
        <I18nProvider locale={locale} dict={t}>
          <MotionProvider>
            <a href="#main" className="sr-only z-[100] rounded-full bg-choco px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              {t.common.skipToContent}
            </a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <MobileBar />
            <TelegramFab />
            <CartDrawer />
            <Toast />
            <CartHydrator />
            <IntroSplash />
            <script dangerouslySetInnerHTML={{ __html: introScript }} />
          </MotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
