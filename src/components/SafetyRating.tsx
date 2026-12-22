import { SAFETY } from '../data/safety'
import type { Car } from '../lib/types'

const STAR = 'M8 1.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.7z'

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" role="img" aria-label={`${label}: ${value} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 16 16" data-on={n <= value} aria-hidden="true"><path d={STAR} /></svg>
      ))}
    </span>
  )
}

/** Adult and child crash test stars for the selected car. */
export function SafetyRating({ car, variant }: { car: Car; variant: number }) {
  const s = SAFETY[car.id]
  const v = car.variants[variant]!
  const uncovered = s?.notCovered && `${v.name} ${v.engine}`.toLowerCase().includes(s.notCovered.toLowerCase())
  return (
    <section className="safety" aria-labelledby="safety-title">
      <h2 id="safety-title" className="small-title">Safety rating</h2>
      {s ? (
        <>
          <p><span>Adult</span><Stars value={s.adult} label="Adult safety" /></p>
          <p><span>Child</span><Stars value={s.child} label="Child safety" /></p>
          <small>
            {s.by} crash test, {s.year}. {s.note} {uncovered && `The test did not cover this ${s.notCovered} variant.`}
          </small>
        </>
      ) : (
        <small>No crash test result published for this car in India.</small>
      )}
    </section>
  )
}

/** Short version for the small cards. */
export function SafetyLine({ car }: { car: Car }) {
  const s = SAFETY[car.id]
  return <span className="safety-line">{s ? `Adult ${s.adult}★ Child ${s.child}★` : 'Not crash tested'}</span>
}
