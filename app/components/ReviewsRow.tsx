'use client';

import { Star } from '@/app/components/BrandIcons';
import { useGuidedRow } from '@/app/components/useGuidedRow';
import s from './Reviews.module.css';

type Card = { author: string; rating: number; text: string; when: string };

/**
 * The reviews.
 *
 * On a phone they are a row to swipe sideways, with the next review peeking in from the right edge so it is plain there
 * is more to see. (Abel, Dec 7, 2026: this row for the reviews, not the guided card of the six steps.) The swiping is
 * plain CSS; the script only notes, once, that a visitor moved the row. On tablets and computers the same cards sit
 * in a grid.
 */
export default function ReviewsRow({ items }: { items: Card[] }) {
  // used here for its row-watching only: it reports the first swipe as carousel_advance { carousel: 'reviews' }
  const { row } = useGuidedRow<HTMLOListElement>('reviews');

  return (
    <ol ref={row} className={s.row}>
      {items.map((review) => (
        <li key={`${review.author}-${review.when}`} className={s.review}>
          <div className={s.who}>
            <div className={s.whoText}>
              <p className={s.author}>{review.author}</p>
              <p className={s.when}>{`${review.when} · Google`}</p>
            </div>
            <span className={s.stars} role="img" aria-label={`${review.rating.toFixed(1)} out of 5 stars`}>
              {Array.from({ length: Math.round(review.rating) }, (_, n) => (
                <Star key={n} size={13} />
              ))}
            </span>
          </div>
          <p className={s.quote}>{`“${review.text}”`}</p>
        </li>
      ))}
    </ol>
  );
}
