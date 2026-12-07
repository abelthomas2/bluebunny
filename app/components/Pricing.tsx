import SectionHead from '@/app/components/SectionHead';
import PriceEstimator from '@/app/components/PriceEstimator';
import frame from './Section.module.css';
import s from './Pricing.module.css';

// Copy and prices follow the design file (Blue Bunny design board), word for word.
const TILES = [
  { name: 'Base fee', price: '$50' },
  { name: 'Per bedroom', price: '+ $19' },
  { name: 'Per bathroom', price: '+ $18' },
];

const ADD_ONS = [
  { name: 'Pool cleaning', price: '$18 / turn' },
  { name: 'Grill cleaning', price: '$12 / turn' },
  { name: 'Blue Bunny Consumables Program', price: '$7 + $4 / bath' },
  { name: 'Deep clean, scheduled or as needed', price: '+40% of turn price' },
];

/** "Price any turn yourself.": the base prices, the add-ons and the estimator. */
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
                  <dt>{tile.name}</dt>
                  <dd>{tile.price}</dd>
                </div>
              ))}
            </dl>
            <p className={s.example}>
              <strong>Example: </strong>3 BR / 2 BA = $50 + (3 × $19) + (2 × $18) = <strong>$143</strong>
            </p>
            <p className={s.fine}>
              The base fee covers the kitchen, living areas and common spaces. Studios are priced as 1 BR / 1 BA.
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
      </div>
    </section>
  );
}
