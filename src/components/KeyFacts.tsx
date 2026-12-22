import { FACT_HELP } from '../data/factHelp'
import { drivingOf, factsOf, type Fact } from '../lib/facts'
import type { Car } from '../lib/types'
import { Info } from './Info'

function Facts({ facts }: { facts: Fact[] }) {
  return (
    <dl className="facts">
      {facts.map((f) => (
        <div key={f.name} data-known={f.value !== null}>
          <dt>{f.name}<Info name={f.name} help={FACT_HELP[f.help]} /></dt>
          <dd>{f.value ?? f.missing ?? 'Not confirmed'}{f.value && f.detail && <small>{f.detail}</small>}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Numbers a check mark cannot show: engine, mileage, size, tyres and screen, and how the car drives. */
export function KeyFacts({ car, variant }: { car: Car; variant: number }) {
  return (
    <section className="block" aria-labelledby="facts-title">
      <h2 id="facts-title">Key facts</h2>
      <Facts facts={factsOf(car, variant)} />
      <h3 className="facts-title">Driving and control</h3>
      <Facts facts={drivingOf(car, variant)} />
    </section>
  )
}
