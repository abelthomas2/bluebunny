'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Icon } from '@/app/components/BrandIcons';
import { track } from '@/app/lib/analytics';
import s from './Process.module.css';

// Copy follows the design file (Blue Bunny design board), word for word. Each step has the phone's short text and
// the longer one the desktop cards carry.
const STEPS = [
  {
    title: 'Pre-turn prep',
    short: 'Property notes reviewed. Assignment confirmed the night before and one hour out.',
    long: 'The specialist reviews the property information document: access, add-ons, consumables and staging notes. The assignment is confirmed the night before and one hour out.',
  },
  {
    title: 'Arrival and walkthrough',
    short: 'Arrival photo sent. As-found photos of every room before anything is touched.',
    long: 'Arrival photo and text the moment we are on site. Hazard sweep, then as-found photos of every room before anything is touched. Laundry starts first.',
  },
  {
    title: 'Top-to-bottom clean',
    short: 'Kitchen, living, bedrooms, bathrooms, floors. Worked in sequence so nothing is skipped.',
    long: 'Kitchen, living, bedrooms, bathrooms and floors, worked in sequence. Bathroom cloths stay in bathrooms. Mop pads rotate between zones.',
  },
  {
    title: 'Linen reset and restock',
    short: 'Linens washed hot and fully dried. Supplies restocked. Staged to your listing photos.',
    long: 'Linens washed hot and fully dried. Consumables restocked. The unit is staged to your listing photos.',
  },
  {
    title: 'Photo report',
    short: 'Every room photographed guest-ready. Flags and inventory logged. Report in 30 minutes.',
    long: 'Every room photographed guest-ready with time stamps. Damage, flags and inventory logged. The report reaches you within 30 minutes of lockup.',
  },
  {
    title: 'Lockup and departure',
    short: "Final walkthrough along the guest's path. Doors, windows, climate. Departure photo.",
    long: "A final walkthrough along the guest's arrival path. Lights, climate, windows and doors set. A departure photo confirms lockup.",
  },
];

const TOTAL = STEPS.length;
const two = (n: number) => String(n).padStart(2, '0');

/**
 * The six steps of a turn.
 *
 * On a phone they are one card at a time: swipe sideways, or use the links at the foot of the card ("Next: ..." and
 * "Back"). The row itself is plain CSS (scroll snapping in Process.module.css), so it swipes even before this script
 * loads; the script makes the links work and keeps track of which card is showing.
 * On tablets and computers the same six cards sit in a grid and none of this runs.
 */
export default function Steps() {
  const row = useRef<HTMLOListElement>(null);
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
          track('carousel_advance', { carousel: 'process' });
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
  }, []);

  // Slide to a card. `by` is +1 for "Next", -1 for "Back"; `to` is a card to go straight to.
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
      const link = cards[target].querySelector<HTMLButtonElement>(wanted) ?? cards[target].querySelector<HTMLButtonElement>('[data-link]');
      link?.focus({ preventScroll: true });
    }
  };

  return (
    <ol ref={row} className={s.steps}>
      {STEPS.map((step, i) => {
        // only the showing card's links are tab stops, so Tab does not walk through cards that are off screen
        const tab = i === showing ? 0 : -1;
        return (
          <li key={step.title} className={s.step}>
            <div className={s.top}>
              <span className={s.label}>{`Step ${two(i + 1)} of ${two(TOTAL)}`}</span>
              <span className={s.bars} aria-hidden="true">
                {STEPS.map((other, j) => (
                  <span key={other.title} className={j <= i ? `${s.bar} ${s.barOn}` : s.bar} />
                ))}
              </span>
            </div>
            <span className={s.num}>{two(i + 1)}</span>
            <h3 className={s.title}>{step.title}</h3>
            <p className={`${s.text} ${s.short}`}>{step.short}</p>
            <p className={`${s.text} ${s.long}`}>{step.long}</p>
            <div className={s.foot}>
              {i > 0 ? (
                <button type="button" className={s.back} data-link="back" tabIndex={tab} onClick={(event) => go(event, { by: -1 })}>
                  <span className={s.flip}>
                    <Icon name="arrow" size={16} />
                  </span>
                  Back
                </button>
              ) : null}
              {i < TOTAL - 1 ? (
                <button type="button" className={s.next} data-link="next" tabIndex={tab} onClick={(event) => go(event, { by: 1 })}>
                  <span>
                    <span className={s.pre}>Next:</span> {STEPS[i + 1].title}
                  </span>
                  <Icon name="arrow" size={16} />
                </button>
              ) : (
                <button type="button" className={`${s.next} ${s.again}`} data-link="next" tabIndex={tab} onClick={(event) => go(event, { to: 0 })}>
                  Back to step 01
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
