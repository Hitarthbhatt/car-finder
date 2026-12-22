import type { Importance } from '../lib/types'

const OPTIONS: [Importance, string][] = [['important', 'Imp'], ['good', 'Good to have'], ['not', 'Not imp']]

export function ImportancePicker(props: { name: string; value: Importance; onChange: (v: Importance) => void }) {
  return (
    <div className="picker" role="group" aria-label={`How much ${props.name} matters`}>
      {OPTIONS.map(([value, label]) => (
        <button key={value} type="button" data-level={value} aria-pressed={value === props.value} onClick={() => props.onChange(value)}>
          {label}
        </button>
      ))}
    </div>
  )
}
