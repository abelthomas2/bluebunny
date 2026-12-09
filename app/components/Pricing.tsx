import SectionHead from '@/app/components/SectionHead';
import PriceEstimator from '@/app/components/PriceEstimator';
import frame from './Section.module.css';
import s from './Pricing.module.css';

// Copy and prices follow the design file (Blue Bunny design board), word for word.
const TILES = [
  { name: 'Base fee', note: 'kitchen + living', price: '$50' },
  { name: 'Per bedroom', note: '', price: '+ $19' },
  { name: 'Per bathroom', note: '', price: '+ $18' },
];

const ADD_ONS = [
  { name: 'Pool cleaning', price: '$18 / turn' },
  { name: 'Grill cleaning', price: '$12 / turn' },
  { name: 'Blue Bunny Consumables Program', price: '$7 + $4 / bath' },
  { name: 'Deep clean, scheduled or as needed', price: '+40% of turn price' },
];

// Back on the page on Dec 9, 2026, always open: a fee that is hard to find reads as a hidden fee.
const FEES = [
  {
    name: 'Team Clean',
    price: '$50',
    note: 'For same-day turns on properties with more than 3 bedrooms. We send two cleaners so the unit is ready by check-in.',
  },
  {
    name: 'Offsite laundry',
    price: '$20',
    note: 'A handling fee when there is no working washer or dryer on site, and on same-day turns over 3 bedrooms.',
  },
  {
    name: 'Short-notice fee',
    price: '$25',
    note: 'Only when a turn was not on your calendar, and not requested, before the day it has to be finished. Rare if you share calendar access.',
  },
];

/** "Price any turn yourself.": the base prices, the add-ons, the estimator and the situational fees. */
export default function Pricing() {
  return (
    <section id="pricing" className={`${frame.section} ${frame.white}`}>
      <div className={frame.inner}>
        <SectionHead
          title="Price any turn yourself."
          intro="$50, plus $19 per bedroom and $18 per bathroom. A 3-bed, 2-bath turn is $143."
        />

        <div className={s.pair}>
          <div className={`${s.card} ${s.base}`}>
            <h3 className={s.label}>Base turnover pricing</h3>
            <dl className={s.tiles}>
              {TILES.map((tile) => (
                <div key={tile.name} className={s.tile}>
                  <dt>
                    {tile.name}
                    {tile.note && <span className={s.tileNote}>{tile.note}</span>}
                  </dt>
                  <dd>{tile.price}</dd>
                </div>
              ))}
            </dl>
            <p className={s.example}>
              <strong>Example: </strong>3 BR / 2 BA = $50 + (3 × $19) + (2 × $18) = <strong>$143</strong>
            </p>
            <p className={s.terms}>Weekly invoices on net-7 terms. No deposit, no long-term contract.</p>

            <h3 className={`${s.label} ${s.labelAddOns}`}>Add-on services</h3>
            <ul className={s.rows}>
              {ADD_ONS.map((row) => (
                <li key={row.name} className={s.row}>
                  <span className={s.rowName}>{row.name}</span>
                  <span className={s.rowPrice}>{row.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <PriceEstimator />
        </div>

        <div className={`${s.card} ${s.feesCard}`}>
          <h3 className={`${s.label} ${s.labelFees}`}>Situational fees</h3>
          <ul className={s.fees}>
            {FEES.map((fee) => (
              <li key={fee.name} className={s.fee}>
                <div className={s.feeHead}>
                  <span className={s.feeName}>{fee.name}</span>
                  <span className={s.feePrice}>{fee.price}</span>
                </div>
                <p className={s.feeNote}>{fee.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
