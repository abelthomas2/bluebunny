import Image from 'next/image';
import { Icon } from '@/app/components/BrandIcons';
import SectionHead from '@/app/components/SectionHead';
import frame from './Section.module.css';
import s from './Team.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.
const STANDARDS = [
  {
    title: 'STR experience required',
    text: 'Short-term rental and hospitality experience required. We screen for relevant background before anything else.',
  },
  {
    title: 'Background checked and verified',
    text: 'Criminal history, identity verification and driving record. Not a one-time check: we audit continuously.',
  },
  {
    title: 'Quality-verified on our standards',
    text: 'Every specialist orients to our checklist, reporting tools and access protocols. No solo turns until quality is verified on site.',
  },
];

/** "A vetted team that protects your brand": the team photo and the three hiring standards. */
export default function Team() {
  return (
    <section id="team" className={`${frame.section} ${frame.mist}`}>
      <div className={frame.inner}>
        <SectionHead
          title="A vetted team that protects your brand"
          intro="Our specialists have access to your properties and your reputation. We carry general liability insurance and a janitorial bond."
        />

        <div className={s.body}>
          <div className={s.left}>
            <div className={s.photo}>
              <Image
                src="/vetting.webp"
                alt="A Blue Bunny specialist making a bed"
                fill
                sizes="(min-width: 1024px) 760px, (min-width: 720px) 680px, 100vw"
              />
            </div>
          </div>

          <div className={s.right}>
            <p className={`${s.label} ${s.labelStandards}`}>Our standards</p>
            <ol className={s.standards}>
              {STANDARDS.map((standard, i) => (
                <li key={standard.title} className={`${s.card} ${s.standard}`}>
                  <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                  <div className={s.standardText}>
                    <h3 className={s.standardTitle}>{standard.title}</h3>
                    <p className={s.standardBody}>{standard.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={s.backup}>
              <span className={s.checkdot}>
                <Icon name="check" size={16} strokeWidth={2.6} />
              </span>
              <p>We keep backup specialists ready and remove underperformers before issues reach your guests.</p>
            </div>
            <p className={s.badges}>Insured · Bonded · Background-checked specialists</p>
          </div>
        </div>
      </div>
    </section>
  );
}
