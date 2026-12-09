import Image from 'next/image';
import { Icon } from '@/app/components/BrandIcons';
import SectionHead from '@/app/components/SectionHead';
import TrackedLink from '@/app/components/TrackedLink';
import frame from './Section.module.css';
import s from './Reporting.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.

const INCLUDES = [
  'Before and after photos, every room',
  'Damage and maintenance flags with a severity rating',
  'Low-supply alerts with restock counts',
  'Linen condition and towel inventory',
  'Lockup confirmation with a time stamp',
];

const STATS = [
  { value: '41', caption: 'Timestamped photos' },
  { value: '1', caption: 'Maintenance flag' },
  { value: '2', caption: 'Items low' },
  { value: '2 hr 7 min', caption: 'On site' },
];

// Supplies and lockup, as the sample report itself has them (Dec 9, 2026: the card showed only photos, the flag and four numbers).
const SUPPLIES = '8 items counted, 2 low: paper towels and dish soap.';
const LOCKUP = ['Doors locked, windows closed', 'Thermostat 70°F, fan auto', 'Access credentials deleted'];

// The photos are the sample turn's own, the ones the sample report page shows in its album.
const ALBUM = '/samplereport';

// In the lines below, \u00a0 is a space a line cannot break at: a time keeps its AM or PM, and "On site" stays whole.

// The before and after pair: the master bedroom (picked Dec 7, 2026).
const PAIR = [
  { file: 'af-bedroom-bed.jpg', tag: 'As found', time: '11:09\u00a0AM', alt: 'Master bedroom as found, before cleaning' },
  { file: 'pt-bedroom-bed.jpg', tag: 'Post-turn', time: '1:05\u00a0PM', alt: 'Master bedroom guest-ready' },
];

const TURN = 'Apr 28, 2026 · 1 BR / 1 BA · On\u00a0site 11:05\u00a0AM to 1:12\u00a0PM';
const LOGGED = 'Severity: Low · Logged\u00a011:13\u00a0AM';

// How wide each photo is drawn, so a phone is not sent a desktop-size file.
const PAIR_SIZES = '(min-width: 1200px) 341px, (min-width: 1024px) calc(33.4vw - 59px), (min-width: 720px) 316px, calc(50vw - 44px)';
const FLAG_SIZES = '(min-width: 1200px) 382px, (min-width: 1024px) calc(33.4vw - 18px), (min-width: 720px) 254px, calc(100vw - 82px)';

// The label this section's links have always sent with their analytics events, kept so the numbers stay comparable.
const LOCATION = 'what_pms_get';

/** "A report, not a folder of photos.": what every report includes, then one real report as the example. */
export default function Reporting() {
  return (
    <section id="reporting" className={`${frame.section} ${frame.mist}`}>
      <div className={frame.inner}>
        <SectionHead
          title="A report, not a folder of photos."
          intro="Most cleaners send a folder of photos. You get one structured report with everything your team needs to act before the next guest walks in."
        />

        <div className={s.cards}>
          <div className={s.card}>
            <h3 className={`${s.label} ${s.includesLabel}`}>Every report includes</h3>
            <ul className={s.includes}>
              {INCLUDES.map((item) => (
                <li key={item} className={s.include}>
                  <span className={s.dot} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
              <li className={`${s.include} ${s.delivery}`}>
                <Icon name="clock" size={18} className={s.clock} />
                <span>In your inbox within 30 minutes of lockup</span>
              </li>
            </ul>
          </div>

          <div className={`${s.card} ${s.sample}`}>
            <div className={s.sampleHead}>
              <p className={s.label}>Sample turnover report</p>
              <h3 className={s.address}>1847 Champions Gate Blvd, Davenport</h3>
              <p className={s.meta}>{TURN}</p>
            </div>

            <div className={s.split}>
              <div className={s.pair}>
                {PAIR.map((photo) => (
                  <figure key={photo.file} className={s.photo}>
                    <div className={s.pic}>
                      <Image src={`${ALBUM}/${photo.file}`} alt={photo.alt} fill sizes={PAIR_SIZES} className={s.cover} />
                    </div>
                    <figcaption className={s.caption}>
                      <span className={s.tag}>{photo.tag}</span> · {photo.time}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className={s.aside}>
                <div className={s.flag}>
                  <div className={s.flagPhoto}>
                    <Image
                      src={`${ALBUM}/flag-baseboard.jpg`}
                      alt="Baseboard separating from the wall beside the tub"
                      fill
                      sizes={FLAG_SIZES}
                      className={s.cover}
                    />
                  </div>
                  <div className={s.flagText}>
                    <p className={`${s.label} ${s.flagLabel}`}>Maintenance flag</p>
                    <h4 className={s.flagTitle}>Baseboard separation, bathroom</h4>
                    <p className={s.flagBody}>
                      Baseboard pulling away from wall near tub apron. Possible moisture intrusion.{' '}
                      <span className={s.keep}>Pre-existing.</span> Recommend maintenance inspection.
                    </p>
                    <p className={s.flagMeta}>{LOGGED}</p>
                  </div>
                </div>
                <p className={s.note}>
                  Our specialist spotted it and photographed it. Our software read the photo, wrote the assessment and rated the
                  severity, before the report reached the inbox.
                </p>
              </div>

              <ul className={s.stats}>
                {STATS.map((stat) => (
                  <li key={stat.caption} className={s.stat}>
                    <span className={s.value}>{stat.value}</span>
                    <span className={s.statCaption}>{stat.caption}</span>
                  </li>
                ))}
              </ul>

              <div className={s.strip}>
                <div className={s.stripCell}>
                  <p className={s.stripLabel}>Supplies</p>
                  <p className={s.stripText}>{SUPPLIES}</p>
                </div>
                <div className={s.stripCell}>
                  <p className={s.stripLabel}>Lockup</p>
                  <ul className={s.ticks}>
                    {LOCKUP.map((line) => (
                      <li key={line} className={s.tick}>
                        <Icon name="check" size={14} strokeWidth={2.2} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={s.actions}>
                <TrackedLink
                  href="/samplereport"
                  event="sample_report_tap"
                  eventProps={{ location: LOCATION }}
                  className={s.button}
                >
                  Follow this turn from arrival to lockup
                </TrackedLink>
                <TrackedLink
                  href="/blue-bunny-sample-turnover-report.pdf"
                  target="_blank"
                  rel="noopener"
                  event="pdf_download"
                  eventProps={{ location: LOCATION }}
                  className={s.link}
                >
                  Open the sample report PDF
                  <Icon name="arrow" size={16} />
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
