import type { Availability } from '../lib/types'

const PATHS = { yes: 'M3.5 8.5 7 12l6-7.5', no: 'm4.5 4.5 7 7m0-7-7 7', unknown: 'M4 8h8' }
export const MARK_LABEL = { yes: 'Available', no: 'Not available', unknown: 'Not confirmed' }

/** Green check, red cross, or grey dash when the source does not say. */
export function Mark({ value }: { value: Availability }) {
  return (
    <span className="mark" data-value={value}>
      <svg viewBox="0 0 16 16" role="img" aria-label={MARK_LABEL[value]}>
        <path d={PATHS[value]} />
      </svg>
    </span>
  )
}
