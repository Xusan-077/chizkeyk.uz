import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { InstagramIcon, SparkIcon, TruckIcon, UsersIcon } from "@/components/ui/Icons";

export async function TrustStrip() {
  const { t } = await getI18n();
  const items = [
    { icon: InstagramIcon, value: `${SITE.instagramFollowers}+`, label: t.trust.followers },
    { icon: UsersIcon, value: SITE.customers, label: t.trust.customers },
    { icon: SparkIcon, value: t.trust.dailyValue, label: t.trust.dailyLabel },
    { icon: TruckIcon, value: t.trust.deliveryValue, label: t.trust.deliveryLabel },
  ];
  return (
    <section aria-label={t.trust.aria} className="container-page pt-10 sm:pt-14">
      <ul className="grid grid-cols-2 gap-3 rounded-3xl bg-choco p-3 text-cream sm:p-4 lg:grid-cols-4">
        {items.map(({ icon: Icon, value, label }) => (
          <li key={label} className="flex items-center gap-3 rounded-2xl bg-cream/5 p-3 sm:p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-butter text-choco sm:size-12">
              <Icon className="size-5 sm:size-6" />
            </span>
            <span className="min-w-0">
              <b className="block font-display text-base leading-tight whitespace-nowrap sm:text-2xl">{value}</b>
              <span className="block text-xs text-cream/70 sm:text-sm">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
