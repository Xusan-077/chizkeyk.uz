import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { btn, cn } from "@/lib/cn";

export default async function NotFound() {
  const { locale, t } = await getI18n();
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="font-display text-8xl font-semibold text-berry">404</p>
      <h1 className="mt-4 text-3xl font-semibold">{t.notFound.title}</h1>
      <p className="mt-3 text-choco-soft">{t.notFound.text}</p>
      <Link href={localePath(locale, "/menyu")} className={cn(btn.base, btn.primary, btn.lg, "mt-8")}>
        {t.notFound.cta}
      </Link>
    </div>
  );
}
