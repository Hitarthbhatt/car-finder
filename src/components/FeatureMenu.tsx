import { useLayoutEffect, useRef } from 'react'
import { FEATURES, type FeatureId } from '../data/features'
import { availability, importanceOf } from '../lib/match'
import type { Car, Importance, Preferences } from '../lib/types'
import { FeatureInfo } from './FeatureInfo'
import { ImportancePicker } from './ImportancePicker'
import { Mark } from './Mark'

const GROUPS = [...new Set(FEATURES.map((f) => f.group))]

interface Props {
  car: Car
  variant: number
  prefs: Preferences
  update: (change: Partial<Preferences>) => void
  setImportance: (id: FeatureId, v: Importance) => void
  onClose: () => void
}

export function FeatureMenu({ car, variant, prefs, update, setImportance, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  // Layout effect: the dialog must close while still on the page, so focus goes back to the button that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => dialog?.close()
  }, [])
  const toggle = (id: FeatureId) =>
    update({ ticked: prefs.ticked.includes(id) ? prefs.ticked.filter((x) => x !== id) : [...prefs.ticked, id] })

  return (
    <dialog ref={ref} className="menu" aria-labelledby="menu-title" onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="menu-body">
        <header>
          <div>
            <h2 id="menu-title">Choose features</h2>
            <p>Tick features to see only those. With nothing ticked, you see all of them.</p>
          </div>
          <button type="button" className="close" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
          </button>
        </header>
        <div className="menu-scroll">
          {GROUPS.map((group) => (
            <fieldset key={group}>
              <legend>{group}</legend>
              {FEATURES.filter((f) => f.group === group).map((f) => (
                <div key={f.id} className="menu-row">
                  <label>
                    <input type="checkbox" checked={prefs.ticked.includes(f.id)} onChange={() => toggle(f.id)} />
                    <span>{f.name}</span>
                    <Mark value={availability(car, variant, f.id)} />
                  </label>
                  <FeatureInfo id={f.id} name={f.name} />
                  <ImportancePicker name={f.name} value={importanceOf(f, prefs)} onChange={(v) => setImportance(f.id, v)} />
                </div>
              ))}
            </fieldset>
          ))}
        </div>
        <footer>
          <button type="button" onClick={() => update({ ticked: [] })}>Clear ticks</button>
          <button type="button" onClick={() => update({ importance: {} })}>Reset importance</button>
          <button type="button" className="primary" onClick={onClose}>Done</button>
        </footer>
      </div>
    </dialog>
  )
}
