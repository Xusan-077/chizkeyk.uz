import { REVIEWS } from "@/data/reviews";
import type { Review } from "@/types";
import { getI18n } from "@/i18n/server";
import { fmt, tr, type Locale } from "@/i18n/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarIcon } from "@/components/ui/Icons";

function ReviewCard({ review, locale, starsLabel, hidden }: { review: Review; locale: Locale; starsLabel: string; hidden?: boolean }) {
  const author = tr(review.author, locale);
  return (
    <li className="w-[80vw] max-w-sm shrink-0 sm:w-96" aria-hidden={hidden || undefined}>
      <figure className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-choco/10">
        <div className="flex gap-0.5 text-berry" aria-label={fmt(starsLabel, { n: review.rating })}>
          {Array.from({ length: review.rating }).map((_, k) => (
            <StarIcon key={k} className="size-4" />
          ))}
        </div>
        <blockquote className="mt-4 flex-1 font-display text-xl leading-snug">&ldquo;{tr(review.text, locale)}&rdquo;</blockquote>
        <figcaption className="mt-5 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-butter font-bold">{author[0]}</span>
          <span className="text-sm">
            <b className="block">{author}</b>
            <span className="text-choco-soft">{tr(review.product, locale)}</span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

/**
 * Infinite auto-scrolling review loop (pure CSS, `animate-reviews` in globals.css @theme).
 * The list is rendered twice and shifted by half its width, so the loop is seamless.
 * Pauses on hover / touch / keyboard focus; with reduced motion it becomes a manual scroller.
 */
export async function Reviews() {
  const { locale, t } = await getI18n();
  return (
    <section className="pt-20 sm:pt-28" aria-labelledby="reviews-title">
      <div className="container-page">
        <SectionHeading eyebrow={t.reviews.eyebrow} title={<span id="reviews-title">{t.reviews.title}</span>} />
      </div>

      <div className="group overflow-hidden py-1 motion-reduce:no-scrollbar motion-reduce:overflow-x-auto">
        {/* no horizontal padding on the track: the -50% shift must equal exactly one copy */}
        <ul className="flex w-max animate-reviews gap-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] group-active:[animation-play-state:paused] motion-reduce:animate-none">
          {REVIEWS.map((r) => (
            <ReviewCard key={r.id} review={r} locale={locale} starsLabel={t.common.stars} />
          ))}
          {REVIEWS.map((r) => (
            <ReviewCard key={`dup-${r.id}`} review={r} locale={locale} starsLabel={t.common.stars} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}
