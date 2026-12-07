'use client';

import { Icon } from '@/app/components/BrandIcons';
import { useGuidedRow } from '@/app/components/useGuidedRow';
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
 * On a phone they are a row to swipe sideways, with the next step peeking in from the right edge: the same row as the
 * reviews. Each card is headed "Step 01 of 06", so it is plain there are more, and every card but the last carries a
 * small "Swipe" cue at its top right. (Abel, Dec 7, 2026.) The swiping is plain CSS (Process.module.css); the script
 * only notes, once, that a visitor moved the row.
 * On tablets and computers the same six cards sit in a grid, each with its plain number.
 */
export default function Steps() {
  // used here for its row-watching only: it reports the first swipe as carousel_advance { carousel: 'process' }
  const { row } = useGuidedRow<HTMLOListElement>('process');

  return (
    <ol ref={row} className={s.steps}>
      {STEPS.map((step, i) => (
        <li key={step.title} className={s.step}>
          <div className={s.top}>
            <span className={s.label}>{`Step ${two(i + 1)} of ${two(TOTAL)}`}</span>
            {i < TOTAL - 1 ? (
              <span className={s.swipe} aria-hidden="true">
                Swipe
                <Icon name="arrow" size={16} />
              </span>
            ) : null}
          </div>
          <span className={s.num}>{two(i + 1)}</span>
          <h3 className={s.title}>{step.title}</h3>
          <p className={`${s.text} ${s.short}`}>{step.short}</p>
          <p className={`${s.text} ${s.long}`}>{step.long}</p>
        </li>
      ))}
    </ol>
  );
}
