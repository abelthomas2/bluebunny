import SectionHead from '@/app/components/SectionHead';
import TrackedLink from '@/app/components/TrackedLink';
import { FORM_ANCHOR } from '@/app/lib/brand';
import frame from './Section.module.css';
import s from './HowItStarts.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.
const STEPS = [
  {
    title: 'Quick fit check',
    text: 'A 15-minute call about your portfolio size, service area, property types and the standards or checklists your team uses.',
  },
  {
    title: 'Setup',
    text: 'We sync with your calendar, align on your checklist and access workflow, and sort supply logistics. You approve everything before we touch a property.',
  },
  {
    title: 'Pilot turns',
    text: 'We start with 3 to 5 doors so you can compare quality and reporting side by side with your current setup. Scale up when you are ready.',
  },
];

const TERMS = ['No long-term contract', 'No deposit', 'Weekly invoices, net-7', 'Free reclean if a turn is not guest-ready'];

/** "Your first turns within 72 hours.": the three steps of starting a pilot, the terms, and the way to the form. */
export default function HowItStarts() {
  return (
    <section id="how-it-starts" className={`${frame.section} ${frame.mist}`}>
      <div className={frame.inner}>
        <SectionHead
          title="Your first turns within 72 hours."
          intro="Start with 3 to 5 doors. Your current setup keeps the rest."
        />

        <ol className={s.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title} className={s.step}>
              <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
              <div className={s.stepText}>
                <h3 className={s.title}>{step.title}</h3>
                <p className={s.text}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <ul className={s.terms}>
          {TERMS.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>

        <div className={s.tail}>
          <TrackedLink
            href={FORM_ANCHOR}
            className={s.button}
            event="cta_onboarding_tap"
            eventProps={{ location: 'onboarding_steps' }}
          >
            Start a pilot
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
