import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { TelegramIcon } from "@/components/ui/Icons";

export async function TelegramFab() {
  const { t } = await getI18n();
  return (
    <a
      href={SITE.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.orderTelegram}
      className="group fixed right-4 bottom-24 z-40 flex h-14 items-center gap-2 rounded-full bg-telegram pr-4 pl-4 text-white transition hover:brightness-110 active:scale-95 md:right-6 md:bottom-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-telegram/40 [animation-duration:2.6s] motion-reduce:hidden" />
      <TelegramIcon className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">{t.common.orderTelegram}</span>
    </a>
  );
}
