import { Icon, type IconName } from '@/app/components/BrandIcons';
import SectionHead from '@/app/components/SectionHead';
import frame from './Section.module.css';
import s from './WhatYouGet.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.
const FEATURES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'calendar',
    title: 'Scheduled from your calendar',
    text: 'We read your booking calendar from Guesty, Hostaway, Hospitable, Lodgify, OwnerRez, Airbnb or VRBO, so a turn is queued the moment a guest books.',
  },
  {
    icon: 'bag',
    title: 'Consumables, covered',
    text: 'We source, deliver and restock guest essentials through the optional Blue Bunny Consumables Program. No supply runs, no extra vendors.',
  },
  {
    icon: 'file',
    title: 'A report in 30 minutes',
    text: 'A photo report with damage flags, inventory and action items reaches your inbox within 30 minutes of lockup.',
  },
  {
    icon: 'trend',
    title: 'From 5 doors to 50',
    text: 'Add properties without adding to your workload. The same six steps run on every one.',
  },
];

/** "Everything you need to stop babysitting turnovers": the four things a manager gets, one card each. */
export default function WhatYouGet() {
  return (
    <section id="what-you-get" className={`${frame.section} ${frame.white}`}>
      <div className={frame.inner}>
        <SectionHead title="Everything you need to stop babysitting turnovers" />

        <ul className={s.cards}>
          {FEATURES.map((feature) => (
            <li key={feature.icon} className={s.card}>
              <span className={s.tile}>
                <Icon name={feature.icon} size={22} />
              </span>
              <div className={s.text}>
                <h3 className={s.title}>{feature.title}</h3>
                <p className={s.body}>{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
