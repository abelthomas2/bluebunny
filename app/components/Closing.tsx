import BunnyPeek from '@/app/components/BunnyPeek';
import TrackedLink from '@/app/components/TrackedLink';
import { FORM_ANCHOR, PHONE_DISPLAY, PHONE_TEL, SUPPORT_HOURS } from '@/app/lib/brand';
import s from './Closing.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.
const CHIPS = ['Reporting after every turn', 'Calendar-synced scheduling', 'Same-day turns supported'];

/** The closing call to action on Apron Blue, with the bunny peeking over the footer. */
export default function Closing() {
  return (
    <section className={s.closing} data-action-bar="hide">
      <div className={s.inner}>
        <div className={s.text}>
          <h2 className={s.title}>Try us on 3 to 5 doors. Keep your current setup on the rest.</h2>
          <ul className={s.chips}>
            {CHIPS.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <div className={s.buttons}>
            <TrackedLink
              href={FORM_ANCHOR}
              className={`${s.button} ${s.ink}`}
              event="cta_onboarding_tap"
              eventProps={{ location: 'final_cta' }}
            >
              Start a pilot
            </TrackedLink>
            <TrackedLink
              href={PHONE_TEL}
              className={`${s.button} ${s.white}`}
              event="cta_call_tap"
              eventProps={{ location: 'final_cta' }}
            >
              {`Call or text ${PHONE_DISPLAY}`}
            </TrackedLink>
          </div>
          <p className={`${s.where} ${s.whereWide}`}>{`Orlando / Disney corridor · ${SUPPORT_HOURS}`}</p>
        </div>
        <div className={s.foot}>
          <p className={`${s.where} ${s.whereNarrow}`}>
            Orlando / Disney corridor
            <br />
            {SUPPORT_HOURS}
          </p>
          <BunnyPeek size={140} align="end" className={s.peekNarrow} />
          <BunnyPeek size={300} align="end" className={s.peekWide} />
        </div>
      </div>
    </section>
  );
}
