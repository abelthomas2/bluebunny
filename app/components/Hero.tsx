import type { ReactNode } from 'react';
import { getImageProps } from 'next/image';
import TrackedLink from '@/app/components/TrackedLink';
import HeroPilotForm from '@/app/components/HeroPilotForm';
import { Icon, Star, type IconName } from '@/app/components/BrandIcons';
import { FORM_ANCHOR, PHONE_DISPLAY, PHONE_TEL } from '@/app/lib/brand';
import { GOOGLE_RATING } from '@/app/lib/reviews';
import s from './Hero.module.css';

/*
  One hero for every screen (Dec 9, 2026). The headline, the lead, the three checks, the phone link and the trust
  ribbon are each in the page once; Hero.module.css moves and restyles them for phones ("Staggered") and for
  desktop ("Fade"). Before this the page carried two full copies and hid one, so anything that reads the page
  without looking at it (search engines, AI summaries, screen readers with styles off) met two headlines.
  Only the two photos stay separate: they are different pictures, and each layout downloads its own.
*/

// Copy from the design file, word for word.
const EYEBROW = 'For Orlando property managers';

// The headline's two lines: a white plate each on phones, the two lines of the 48 px headline on desktop.
const HEADLINE_TOP = 'Vacation rental cleaning';
const HEADLINE_BOTTOM = 'that reports back.';

// The lead, one paragraph. Its two line ends ("\n") are where the design's desktop lines end. Desktop keeps them
// (white-space: pre in the style sheet), so the lead breaks exactly where the design's does (its column is 560 px
// at every desktop width) even in a browser that wraps text a little differently (Safari). On phones a line end is
// an ordinary space, and the paragraph wraps as the screen wraps it (on a 390 px phone exactly as in the design,
// "short-term" ending the first line).
// "re-linen" must not split at its hyphen: it sits in a no-wrap span, so the text holds no invisible character
// (a word joiner inside "re-linen" read as a stray character to tools that read the page).
const LEAD: ReactNode = (
  <>
    {'We clean, '}
    <span className={s.nowrap}>re-linen</span>
    {' and restock your short-term rentals, then\nsend a full report within 30 minutes of lockup. You stop\nmanaging cleaners.'}
  </>
);

// The checks never leave one word alone on a last line or split "guest-ready" (Safari does both otherwise).
// \u00A0 is a no-break space, an ordinary visible space that a line cannot end on. It is used here rather than a
// no-wrap span because Safari lets a no-wrap span run up to a space's width past the edge before it wraps it.
const CHECKS: ReactNode[] = [
  'Cleaning, linens and restock from one\u00A0partner',
  'A photo and damage report on every\u00A0turn',
  <>
    A free reclean if a turn is <span className={s.nowrap}>not guest-ready</span>
  </>,
];

// The trust ribbon. "label" is the text in the page, shown on desktop; phones have room for the short form only,
// which the style sheet draws from data-short (so no line is in the page twice).
const RIBBON: { icon: IconName; label: string; short: string }[] = [
  { icon: 'shield', label: 'Insured and bonded', short: 'Insured, bonded' },
  { icon: 'calendar', label: 'Same-day turns in 3.5 hours', short: 'Same-day in 3.5 hrs' },
  // the no-show promise (Abel, Dec 9, 2026); the 30-minute report is in the lead, right above
  { icon: 'users', label: 'Backup cleaners on standby', short: 'Backups on standby' },
];

// A 1 x 1 transparent GIF. Each photo's <picture> swaps to it on the layout that doesn't show that photo,
// so a phone never downloads the desktop photo and a computer never downloads the phone crop.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

// The spokesman photo, the whole picture scaled to 2400 x 1350 (nothing retouched). Its file was called
// "hero-desktop-herotesthq.jpg" until Dec 9, 2026: same picture, renamed so the name does not say "test".
// "sizes" is the width it is shown at: 1000 px up to a 1596 px window, then growing to 1150 px (see .photo).
// With that a browser takes the version that fits its screen: a 2x laptop the 2048 px one, a 1x screen the 1080 px one.
const desktopPhoto = getImageProps({
  src: '/hero-desktop-spokesman.jpg',
  alt: "Blue Bunny's spokesman in the Blue Bunny polo, smiling with open hands in a vacation rental living room",
  width: 2400,
  height: 1350,
  sizes: '(min-width: 1597px) 1150px, 1000px',
  loading: 'eager',
  fetchPriority: 'high',
}).props;

// banner5: the same crop as banner4, exactly what the design's 390 x 256 band shows.
const mobilePhoto = getImageProps({
  src: '/hero-mobile-banner5.jpg',
  alt: 'A Blue Bunny specialist wiping down a stainless refrigerator door',
  width: 2048,
  height: 1344,
  sizes: '100vw',
  loading: 'eager',
  fetchPriority: 'high',
}).props;

const rating = GOOGLE_RATING !== null ? GOOGLE_RATING.toFixed(1) : null;
// The rating without the count of reviews (Abel, Dec 9, 2026).
const ratingText = rating === null ? 'Rated on Google' : `${rating} on Google`;

export default function Hero() {
  return (
    // id kept from the old hero: the logo and older links point at #pm-hero
    <section id="pm-hero" className={s.hero}>
      {/* Desktop only: the photo, and the Mist veil that fades it in behind the copy. */}
      <div className={s.photo}>
        <picture>
          <source media="(max-width: 1023.98px)" srcSet={BLANK} />
          <img {...desktopPhoto} alt={desktopPhoto.alt} />
        </picture>
      </div>
      <div className={s.veil} aria-hidden="true" />

      <div className={s.copy}>
        {/* Phones: the photo band, with the label and the headline's two plates on it.
            Desktop: just the label and the headline, at the top of the copy column. */}
        <div className={s.band}>
          <picture className={s.bandPicture}>
            <source media="(min-width: 1024px)" srcSet={BLANK} />
            <img {...mobilePhoto} alt={mobilePhoto.alt} className={s.bandPhoto} />
          </picture>
          <p className={`${s.eyebrow} ${s.mono}`}>
            <span>{EYEBROW}</span>
          </p>
          <h1 className={s.title}>
            <span className={s.plateTop}>
              <span className={s.plate}>{HEADLINE_TOP}</span>
            </span>{' '}
            <span className={s.plateBottom}>
              <span className={s.plate}>{HEADLINE_BOTTOM}</span>
            </span>
          </h1>
        </div>

        <div className={s.rest}>
          <p className={s.lead}>{LEAD}</p>
          <ul className={s.checks}>
            {CHECKS.map((item, i) => (
              <li key={i}>
                <Icon name="check" size={18} strokeWidth={2.2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {/* Phones: two buttons, "Start a pilot" and "Call or text". Desktop: the pilot form is right there in
              the hero, so the pilot button is not shown and the same phone link reads "Prefer to talk? Call or text". */}
          <div className={s.cta}>
            <TrackedLink
              href={FORM_ANCHOR}
              event="cta_onboarding_tap"
              eventProps={{ location: 'hero' }}
              className={s.pilot}
            >
              Start a pilot
            </TrackedLink>
            <span className={s.talkIcon}>
              <Icon name="phone" size={18} />
            </span>
            <p className={s.talk}>
              <span className={s.talkPrefix}>Prefer to talk?{' '}</span>
              <TrackedLink
                href={PHONE_TEL}
                event="cta_call_tap"
                eventProps={{ location: 'hero' }}
                className={s.call}
              >
                Call or text {PHONE_DISPLAY}
              </TrackedLink>
            </p>
          </div>
        </div>
      </div>

      {/* The trust ribbon: between the buttons and the form on phones, under the form (the foot of the hero) on desktop. */}
      <div className={s.ribbon}>
        <ul className={`${s.ribbonList} ${s.mono}`}>
          <li>
            <Star size={16} />
            <span>{ratingText}</span>
          </li>
          {RIBBON.map((item) => (
            <li key={item.icon}>
              <Icon name={item.icon} size={18} className={s.ribbonIcon} />
              <span className={s.label} data-short={item.short}>
                <span className={s.long}>{item.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* The pilot form: a card under the ribbon on phones, one wide card across the bottom on desktop.
          On desktop its slot sets how far down the hero the card sits (see .formSlot). */}
      <div className={s.formSlot}>
        <HeroPilotForm />
      </div>
    </section>
  );
}
