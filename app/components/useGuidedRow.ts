'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { track } from '@/app/lib/analytics';

/**
 * The workings of a "guided" row: cards shown one at a time on a phone, swiped sideways or moved with the links at the
 * foot of each card ("Next", "Back"). The row itself is plain CSS (scroll snapping), so it swipes even before this
 * script loads; this keeps track of which card is showing and makes the links work.
 *
 * It is the same logic as the six steps (Steps.tsx), which was tested first and is left as it is.
 *
 *   row      put on the scrolling list
 *   showing  the index of the card on screen (only its links should be tab stops)
 *   go       slide to a card: { by: 1 } for "Next", { by: -1 } for "Back", { to: 0 } to go straight to one
 */
export function useGuidedRow<T extends HTMLElement>(carousel: string) {
  const row = useRef<T>(null);
  const [showing, setShowing] = useState(0);
  const showingNow = useRef(0);
  // where a tapped link is heading, until the row gets there (so a second tap on the way counts from there)
  const heading = useRef<number | null>(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let frame = 0;

    // Work out which card is showing. `moved` is false for the look taken when the page opens or the window is resized,
    // so a browser that restores the row's old position does not count as the visitor moving it.
    const read = (moved: boolean) => {
      frame = 0;
      const cards = Array.from(el.children) as HTMLElement[];
      const farEnd = el.scrollWidth - el.clientWidth;
      let now = 0;
      // farEnd is 0 when the cards are a grid: nothing scrolls, so the first card counts as showing
      if (farEnd > 1) {
        if (el.scrollLeft >= farEnd - 1) {
          now = cards.length - 1;
        } else {
          let nearest = Infinity;
          cards.forEach((card, i) => {
            const away = Math.abs(card.offsetLeft - cards[0].offsetLeft - el.scrollLeft);
            if (away < nearest) {
              nearest = away;
              now = i;
            }
          });
        }
      }
      if (heading.current === now) heading.current = null;
      if (now !== showingNow.current) {
        showingNow.current = now;
        setShowing(now);
        // once per visit, the first time the visitor moves to another card
        if (moved && !counted.current) {
          counted.current = true;
          track('carousel_advance', { carousel });
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => read(true));
    };
    const onResize = () => read(false);
    // a finger or a wheel on the row takes over from a link's own scroll
    const letGo = () => {
      heading.current = null;
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('touchstart', letGo, { passive: true });
    el.addEventListener('wheel', letGo, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pageshow', onResize);
    // a first look once the page has been laid out
    frame = requestAnimationFrame(() => read(false));

    return () => {
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('touchstart', letGo);
      el.removeEventListener('wheel', letGo);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pageshow', onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [carousel]);

  const go = (event: MouseEvent<HTMLButtonElement>, move: { by?: number; to?: number }) => {
    const el = row.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const from = heading.current ?? showingNow.current;
    const target = Math.max(0, Math.min(cards.length - 1, move.to ?? from + (move.by ?? 0)));
    heading.current = target;
    // smooth, or instant for visitors who ask for less motion: the stylesheet decides
    el.scrollTo({ left: cards[target].offsetLeft - cards[0].offsetLeft });
    // Pressed from the keyboard (a click with no pointer behind it): keep the keyboard's place on the arriving card,
    // on the same link where it has one.
    if (event.detail === 0) {
      const wanted = move.by === -1 ? '[data-link="back"]' : '[data-link="next"]';
      const link =
        cards[target].querySelector<HTMLButtonElement>(wanted) ?? cards[target].querySelector<HTMLButtonElement>('[data-link]');
      link?.focus({ preventScroll: true });
    }
  };

  return { row, showing, go };
}
