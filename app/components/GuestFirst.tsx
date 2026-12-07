import { Icon, type IconName } from '@/app/components/BrandIcons';
import Film from '@/app/components/Film';
import SectionHead from '@/app/components/SectionHead';
import frame from './Section.module.css';
import s from './GuestFirst.module.css';

// Copy follows the design file (Blue Bunny design board), word for word.

// The line under the headline. Its last three words stay together, so a phone breaks the line after the comma.
const LINE = "If any of this sounds familiar, you're not alone.";

const PROBLEMS: { icon: IconName; text: string }[] = [
  { icon: 'alert', text: "Your cleaner no-shows unannounced, and you find out there's a problem when the guest does." },
  { icon: 'message', text: "You're still personally texting cleaners the night before to confirm tomorrow's turns." },
  { icon: 'camera', text: 'A guest reports a dirty unit, and you have no photos, no paper trail, no leverage.' },
  { icon: 'layers', text: 'Cleaning, laundry, restock and inspection are all managed separately, by you.' },
];

/** The first section under the hero: the headline, its line, the four problems, the film and the promise. */
export default function GuestFirst() {
  return (
    <section id="why" className={`${frame.section} ${frame.white}`}>
      <div className={frame.inner}>
        <SectionHead title="You should not hear it from the guest first." intro={LINE} />

        <div className={s.body}>
          <ul className={s.problems}>
            {PROBLEMS.map((problem) => (
              <li key={problem.icon} className={s.problem}>
                <span className={s.tile}>
                  <Icon name={problem.icon} size={22} />
                </span>
                <p>{problem.text}</p>
              </li>
            ))}
          </ul>

          <div className={s.film}>
            <Film />
          </div>
        </div>

        <div className={s.promise}>
          <span className={s.checkdot}>
            <Icon name="check" size={18} strokeWidth={2.6} />
          </span>
          <p>Blue Bunny handles the clean, the documentation and the restock, so you can stop managing cleaners.</p>
        </div>
      </div>
    </section>
  );
}
