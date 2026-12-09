import Image from 'next/image';
import { Icon } from '@/app/components/BrandIcons';
import SectionHead from '@/app/components/SectionHead';
import Steps from '@/app/components/Steps';
import TrackedLink from '@/app/components/TrackedLink';
import frame from './Section.module.css';
import s from './Process.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.


// The order is the promise first, then what we do, then the conditions (Abel, Dec 9, 2026).
const TERMS = [
  'Call or text us. We reply within 15 minutes.',
  "We reclean at no charge. If we cannot reach it before check-in, we credit 50% of that turn's price.",
  'Send photos before the next check-in, and within 24 hours of the report.',
];

/** "What happens on every single turn": the six steps, the public SOP and the reclean guarantee. */
export default function Process() {
  return (
    <section id="process" className={`${frame.section} ${frame.mist}`}>
      <div className={frame.inner}>
        <SectionHead
          title="What happens on every single turn"
          intro="Every turnover follows the same 6 steps, whoever is working that day. The SOP our specialists work from is public."
        />

        <div className={s.body}>
          <Steps />

          <div className={s.side}>
            <div className={`${s.card} ${s.sop}`}>
              <div className={s.by}>
                <Image src="/blue-bunny-head.svg" alt="" width={25} height={30} unoptimized className={s.head} />
                <p className={s.label}>Client Edition · Nov 2026</p>
              </div>
              <h3 className={s.sopTitle}>Cleaning Specialist Standard Operating Procedures</h3>
              <p className={s.meta}>25 pages · 16 sections</p>
              <p className={s.sopText}>The manual our specialists work from. It is public, so you can hold us to it.</p>
              <TrackedLink
                href="/sop.pdf"
                target="_blank"
                rel="noopener"
                event="pdf_download"
                eventProps={{ location: 'process' }}
                className={s.button}
              >
                Read the SOP
              </TrackedLink>
            </div>

            <div className={s.promise}>
              <div className={s.promiseTop}>
                <span className={s.checkdot}>
                  <Icon name="check" size={18} strokeWidth={2.6} />
                </span>
                <p className={s.label}>Our guarantee</p>
              </div>
              <h3 className={s.promiseTitle}>
                A free reclean if a turn is not <span className={s.nowrap}>guest-ready.</span>
              </h3>
              <ol className={s.terms}>
                {TERMS.map((term, i) => (
                  <li key={term} className={s.term}>
                    <span className={s.termNum} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{term}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
