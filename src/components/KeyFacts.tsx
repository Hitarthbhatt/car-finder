import { factsOf } from '../lib/facts'
import type { Car } from '../lib/types'

/** Numbers a check mark cannot show: engine, mileage, size, tyres and screen. */
export function KeyFacts({ car, variant }: { car: Car; variant: number }) {
  return (
    <section className="block" aria-labelledby="facts-title">
      <h2 id="facts-title">Key facts</h2>
      <dl className="facts">
        {factsOf(car, variant).map((f) => (
          <div key={f.name} data-known={f.value !== null}>
            <dt>{f.name}</dt>
            <dd>{f.value ?? f.missing ?? 'Not confirmed'}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
