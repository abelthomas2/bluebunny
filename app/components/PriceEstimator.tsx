'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/app/components/BrandIcons';
import { track } from '@/app/lib/analytics';
import s from './Pricing.module.css';

// The same sums the site has always used.
const BASE_FEE = 50;
const PER_BEDROOM = 19;
const PER_BATHROOM = 18;
const DEEP_CLEAN_RATE = 0.4; // of the turn's price before add-ons
const TEAM_FEE = 50; // two cleaners, on a same-day turn at a home with more than TEAM_OVER bedrooms
const LAUNDRY_FEE = 20; // offsite laundry handling, on the same turns
const TEAM_OVER = 3;
const MIN_ROOMS = 1;
const MAX_ROOMS = 10;

const ADD_ONS = [
  { id: 'pool', label: 'Pool cleaning', more: '', tag: '$18 / turn' },
  { id: 'grill', label: 'Grill cleaning', more: '', tag: '$12 / turn' },
  { id: 'consumables', label: 'Consumables', more: ' (we supply)', tag: '$7 + $4 / bath' },
  { id: 'deepclean', label: 'Deep clean', more: '', tag: '+40%' },
] as const;

type AddOnId = (typeof ADD_ONS)[number]['id'];

type StepperProps = { label: string; value: number; onChange: (next: number) => void };

function Stepper({ label, value, onChange }: StepperProps) {
  const lower = label.toLowerCase();
  return (
    <div className={s.stepper}>
      <span className={s.smallLabel}>{label}</span>
      <div className={s.stepperRow}>
        <button
          type="button"
          className={s.round}
          onClick={() => onChange(Math.max(MIN_ROOMS, value - 1))}
          disabled={value <= MIN_ROOMS}
          aria-label={`Fewer ${lower}`}
        >
          <Icon name="minus" size={18} strokeWidth={2.2} />
        </button>
        <span className={s.count} aria-live="polite" aria-label={`${value} ${lower}`}>
          {value}
        </span>
        <button
          type="button"
          className={s.round}
          onClick={() => onChange(Math.min(MAX_ROOMS, value + 1))}
          disabled={value >= MAX_ROOMS}
          aria-label={`More ${lower}`}
        >
          <Icon name="plus" size={18} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}

/** The price estimator: rooms and add-ons in, cost per turn out. */
export default function PriceEstimator() {
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [selected, setSelected] = useState<Set<AddOnId>>(new Set());
  const [sameDay, setSameDay] = useState(false);
  const used = useRef(false);

  // once per visit, the first time the visitor changes anything
  const markUse = () => {
    if (!used.current) {
      used.current = true;
      track('calculator_use');
    }
  };

  const toggle = (id: AddOnId) => {
    markUse();
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const turn = BASE_FEE + bedrooms * PER_BEDROOM + bathrooms * PER_BATHROOM;
  const consumables = 7 + 4 * bathrooms;
  const deepClean = Math.round(turn * DEEP_CLEAN_RATE);
  // A same-day turn costs nothing extra up to 3 bedrooms. Over that it gets two cleaners and offsite laundry.
  const big = bedrooms > TEAM_OVER;
  const team = sameDay && big;
  const total =
    turn +
    (selected.has('pool') ? 18 : 0) +
    (selected.has('grill') ? 12 : 0) +
    (selected.has('consumables') ? consumables : 0) +
    (selected.has('deepclean') ? deepClean : 0) +
    (team ? TEAM_FEE + LAUNDRY_FEE : 0);

  const sum = [
    `$${BASE_FEE} base`,
    `${bedrooms} BR × $${PER_BEDROOM}`,
    `${bathrooms} BA × $${PER_BATHROOM}`,
    ...(selected.has('pool') ? ['pool $18'] : []),
    ...(selected.has('grill') ? ['grill $12'] : []),
    ...(selected.has('consumables') ? [`consumables $${consumables}`] : []),
    ...(selected.has('deepclean') ? [`deep clean $${deepClean}`] : []),
    ...(team ? [`team $${TEAM_FEE}`, `laundry $${LAUNDRY_FEE}`] : []),
  ].join(' + ');

  return (
    <div className={s.estimator}>
      <h3 className={s.label}>Price estimator</h3>
      <p className={s.estimatorIntro}>Set the rooms and add-ons to see your cost per turn.</p>

      <div className={s.steppers}>
        <Stepper label="Bedrooms" value={bedrooms} onChange={(n) => { markUse(); setBedrooms(n); }} />
        <Stepper label="Bathrooms" value={bathrooms} onChange={(n) => { markUse(); setBathrooms(n); }} />
      </div>

      <div className={s.addOns}>
        <span className={s.smallLabel}>Add-ons</span>
        <div className={s.chips}>
          {ADD_ONS.map((addOn) => {
            const on = selected.has(addOn.id);
            return (
              <button
                key={addOn.id}
                type="button"
                className={on ? `${s.chip} ${s.chipOn}` : s.chip}
                aria-pressed={on}
                onClick={() => toggle(addOn.id)}
              >
                {addOn.more ? (
                  <>
                    <span className={s.narrow}>{addOn.label}</span>
                    <span className={s.wide}>{addOn.label + addOn.more}</span>
                  </>
                ) : (
                  <span>{addOn.label}</span>
                )}
                <span className={s.chipTag}>{addOn.tag}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={s.addOns}>
        <span className={s.smallLabel}>Timing</span>
        <div className={s.chips}>
          <button
            type="button"
            className={sameDay ? `${s.chip} ${s.chipOn}` : s.chip}
            aria-pressed={sameDay}
            onClick={() => {
              markUse();
              setSameDay((on) => !on);
            }}
          >
            <span>Same-day turn</span>
            <span className={s.chipTag}>{big ? `+ $${TEAM_FEE + LAUNDRY_FEE}` : 'no fee'}</span>
          </button>
        </div>
        <p className={s.timingNote}>
          {big
            ? `Over 3 bedrooms, a same-day turn gets two cleaners ($${TEAM_FEE}) and offsite laundry ($${LAUNDRY_FEE}).`
            : 'Same-day turns at 3 bedrooms or fewer cost nothing extra.'}
        </p>
      </div>

      <div className={s.spring} />

      <div className={s.result} aria-live="polite">
        <div className={s.resultText}>
          <span className={s.smallLabel}>Estimated cost per turn</span>
          <span className={s.sum}>{sum}</span>
        </div>
        <span className={s.total}>{`$${total}`}</span>
      </div>
    </div>
  );
}
