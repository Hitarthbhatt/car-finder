import { priceOf, rupees, STATES, stateTax } from '../lib/pricing'
import type { Car, Preferences } from '../lib/types'

interface Props {
  car: Car
  variant: number
  prefs: Preferences
  update: (change: Partial<Preferences>) => void
}

export function PricePanel({ car, variant, prefs, update }: Props) {
  const v = car.variants[variant]!
  const price = priceOf(car, v, prefs)
  const scale = Math.max(prefs.budget, price.onRoad) * 1.05
  const parts = [
    { key: 'ex', name: 'Ex-showroom', value: price.exShowroom },
    { key: 'tax', name: prefs.bhNumber ? 'BH tax for 2 years' : 'RTA tax', value: price.tax },
    { key: 'ins', name: 'Insurance', value: price.insurance },
    { key: 'other', name: 'Other fees', value: price.other },
  ]
  return (
    <section className="price" aria-label="Price">
      <div>
        <p className="price-total">{rupees(price.onRoad)}</p>
        <p>on-road, {prefs.bhNumber ? 'BH number' : prefs.state}</p>
      </div>
      <div className="price-place">
        <div className="switch" role="group" aria-label="Number plate">
          <button type="button" aria-pressed={!prefs.bhNumber} onClick={() => update({ bhNumber: false })}>State number</button>
          <button type="button" aria-pressed={prefs.bhNumber} onClick={() => update({ bhNumber: true })}>BH number</button>
        </div>
        {!prefs.bhNumber && (
          <select aria-label="State" value={prefs.state} onChange={(e) => update({ state: e.target.value })}>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>
      <div className="price-bar">
        <div className="bar" aria-hidden="true">
          <div style={{ width: `${(price.onRoad / scale) * 100}%` }}>
            {parts.map((p) => <span key={p.key} data-part={p.key} style={{ flexGrow: p.value }} />)}
          </div>
          <i style={{ left: `${(prefs.budget / scale) * 100}%` }} />
        </div>
        <ul>
          {parts.map((p) => <li key={p.key}><span data-part={p.key} />{p.name} <strong>{rupees(p.value)}</strong></li>)}
          <li><span data-part="budget" />Your budget</li>
        </ul>
      </div>
      {prefs.bhNumber && (
        <p className="price-note">
          You pay this BH tax again every 2 years. In {prefs.state} the one-time state tax would be {rupees(stateTax(car, v, prefs.state))}. BH is only for
          government, public sector and defence staff, and private staff whose company has offices in 4 or more states.
        </p>
      )}
    </section>
  )
}
