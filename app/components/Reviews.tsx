import { Star } from '@/app/components/BrandIcons';
import ReviewsRow from '@/app/components/ReviewsRow';
import SectionHead from '@/app/components/SectionHead';
import TrackedLink from '@/app/components/TrackedLink';
import { GOOGLE_RATING, GOOGLE_RATING_COUNT, REVIEWS_URL, reviews } from '@/app/lib/reviews';
import frame from './Section.module.css';
import s from './Reviews.module.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-10-14" -> "Oct 2026", as the design file dates a review. */
const monthAndYear = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

/** The Google rating and the reviews themselves (edit them in app/lib/reviews.ts). */
export default function Reviews() {
  const rating = GOOGLE_RATING !== null ? GOOGLE_RATING.toFixed(1) : null;
  const cards = reviews.map((review) => ({
    author: review.author,
    rating: review.rating,
    text: review.text,
    when: monthAndYear(review.date),
  }));

  return (
    <section id="reviews" className={`${frame.section} ${frame.white}`}>
      <div className={frame.inner}>
        <SectionHead title={rating ? `Rated ${rating} on Google. Here is what clients wrote.` : 'Here is what clients wrote.'} />

        <div className={s.summary}>
          <div className={s.rating}>
            {rating ? <span className={s.big}>{rating}</span> : null}
            <div>
              <span className={s.stars} role="img" aria-label={rating ? `${rating} out of 5 stars` : 'Google reviews'}>
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} size={16} />
                ))}
              </span>
              <p className={s.count}>
                {`Google rating${GOOGLE_RATING_COUNT !== null ? ` · ${GOOGLE_RATING_COUNT} reviews` : ''}`}
              </p>
            </div>
          </div>
          <TrackedLink
            href={REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={s.button}
            event="reviews_link_tap"
          >
            View all Google reviews
          </TrackedLink>
        </div>

        <ReviewsRow items={cards} />
      </div>
    </section>
  );
}
