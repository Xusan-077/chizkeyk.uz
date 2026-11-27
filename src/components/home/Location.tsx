import { SITE } from "@/data/site";
import { LogoMark } from "@/components/layout/Logo";
import { getI18n } from "@/i18n/server";
import { btn, cn } from "@/lib/cn";
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon, TelegramIcon } from "@/components/ui/Icons";

export async function Location() {
  const { t } = await getI18n();
  const rows = [
    { icon: PinIcon, label: t.location.address, value: <span className="text-choco-soft">{t.common.address}</span> },
    { icon: ClockIcon, label: t.location.hours, value: <span className="text-choco-soft">{t.location.hoursValue}</span> },
    {
      icon: PhoneIcon,
      label: t.location.phone,
      value: (
        <a href={SITE.phoneHref} className="text-choco-soft hover:text-berry">
          {SITE.phone}
        </a>
      ),
    },
  ];
  return (
    <section id="aloqa" className="container-page scroll-mt-28 pt-20 sm:pt-28" aria-labelledby="loc-title">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-card lg:grid-cols-[1fr_1.3fr]">
        <div className="p-7 sm:p-10">
          <p className="mb-2 text-xs font-bold tracking-[0.18em] text-berry uppercase">{t.location.eyebrow}</p>
          <h2 id="loc-title" className="text-3xl font-semibold sm:text-4xl">
            {t.location.title}
          </h2>
          <ul className="mt-7 space-y-5">
            {rows.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-butter-soft">
                  <Icon className="size-5" />
                </span>
                <span>
                  <b className="block">{label}</b>
                  {value}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.telegram, btn.md)}>
              <TelegramIcon className="size-5" /> Telegram
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.outline, btn.md)}>
              <InstagramIcon className="size-5" /> Instagram
            </a>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden bg-cream-deep">
          {/* Map is display-only so the brand pin stays on the exact point; the button opens full Yandex Maps. */}
          <iframe
            title={t.location.mapTitle}
            src={SITE.mapEmbed}
            loading="lazy"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 size-full border-0"
          />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(100%-0.625rem)]" aria-hidden>
            <div className="relative flex flex-col items-center">
              <span className="grid place-items-center rounded-full bg-choco p-1.5">
                <LogoMark className="size-11" />
              </span>
              <span className="-mt-1.5 size-4 rotate-45 rounded-[3px] bg-choco" />
              <span className="mt-1 h-1.5 w-6 rounded-full bg-choco/25" />
            </div>
            <span className="absolute top-1 left-full ml-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-choco">
              {SITE.name}
            </span>
          </div>
          <a
            href={SITE.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-choco transition hover:bg-choco hover:text-cream"
          >
            <PinIcon className="size-4" /> {t.location.openMap}
          </a>
        </div>
      </div>
    </section>
  );
}
