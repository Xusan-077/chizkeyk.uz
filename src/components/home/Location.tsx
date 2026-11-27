import { SITE } from "@/data/site";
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
        <div className="relative min-h-80 bg-cream-deep">
          <iframe
            title={t.location.mapTitle}
            src={SITE.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[30%] sepia-[15%]"
          />
        </div>
      </div>
    </section>
  );
}
