import { useState } from 'react'
import type { FeatureId } from '../data/features'
import { availability, importanceOf, visibleFeatures, type Changes } from '../lib/match'
import type { Car, Importance, Preferences } from '../lib/types'
import { FeatureInfo } from './FeatureInfo'
import { ImportancePicker } from './ImportancePicker'
import { Mark } from './Mark'

const COLUMNS: [Importance, string][] = [['important', 'Important'], ['good', 'Good to have'], ['not', 'Not important']]

interface Props {
  car: Car
  variant: number
  prefs: Preferences
  /** Marks the features that changed with the last variant the person picked. */
  changes: Changes | null
  setImportance: (id: FeatureId, v: Importance) => void
}

export function FeatureBoard({ car, variant, prefs, changes, setImportance }: Props) {
  const [open, setOpen] = useState<FeatureId | null>(null)
  const all = visibleFeatures(prefs).map((f) => ({ ...f, has: availability(car, variant, f.id), level: importanceOf(f, prefs) }))
  const changeOf = (id: FeatureId) =>
    changes?.added.some((f) => f.id === id) ? 'Added' : changes?.removed.some((f) => f.id === id) ? 'Removed' : undefined
  const count = all.filter((f) => f.has === 'yes').length

  return (
    <section className="block" aria-labelledby="features-title">
      <div className="block-head">
        <h2 id="features-title">
          {car.name} {car.variants[variant]!.name} has {count} of {all.length} {prefs.ticked.length ? 'ticked features' : 'features'}
        </h2>
        <ul className="legend" aria-label="What the marks mean">
          <li><Mark value="yes" /> Available</li>
          <li><Mark value="no" /> Not available</li>
          <li><Mark value="unknown" /> Not confirmed</li>
        </ul>
      </div>
      <div className="columns">
        {COLUMNS.map(([level, title]) => {
          const items = all.filter((f) => f.level === level)
          return (
            <div key={level} className="column">
              <h3 data-level={level}>
                <svg className="bars" viewBox="0 0 20 18" aria-hidden="true">
                  <rect y="11" width="5" height="7" rx="1.5" /><rect x="7.5" y="6" width="5" height="12" rx="1.5" /><rect x="15" width="5" height="18" rx="1.5" />
                </svg>
                {title}
                <span>{items.filter((f) => f.has === 'yes').length} of {items.length}</span>
              </h3>
              <ul className="features">
                {items.map((f) => (
                  <li key={f.id} data-has={f.has} data-change={changeOf(f.id)} data-open={open === f.id}>
                    <button type="button" className="feature-row" aria-expanded={open === f.id} onClick={() => setOpen(open === f.id ? null : f.id)}>
                      <Mark value={f.has} />
                      {f.name}
                      {changeOf(f.id) && <b className="change-tag">{changeOf(f.id)}</b>}
                    </button>
                    <FeatureInfo id={f.id} name={f.name} />
                    {open === f.id && (
                      <div className="feature-detail">
                        <p>{f.why}</p>
                        <ImportancePicker name={f.name} value={f.level} onChange={(v) => setImportance(f.id, v)} />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              {!items.length && <p className="empty">No features here.</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
