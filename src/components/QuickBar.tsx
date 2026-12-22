import { useEffect, useState, type ReactNode, type RefObject } from 'react'
import { levelOf, type Changes, type Score } from '../lib/match'
import { rupees } from '../lib/pricing'
import type { Car } from '../lib/types'
import { usePickedInView } from '../lib/usePickedInView'

/** Pixels at the top of the screen. The bar leaves when less than this much of the details is left. */
const BAR_SPACE = 160

/** True while the variant buttons are above the screen and the car's details are still on it. */
function useBetween(start: RefObject<HTMLElement | null>, end: RefObject<HTMLElement | null>) {
  const [between, setBetween] = useState(false)
  useEffect(() => {
    const [a, b] = [start.current, end.current]
    if (!a || !b) return
    const check = () => setBetween(a.getBoundingClientRect().bottom <= 0 && b.getBoundingClientRect().bottom > BAR_SPACE)
    const watchStart = new IntersectionObserver(check)
    const watchEnd = new IntersectionObserver(check, { rootMargin: `-${BAR_SPACE}px 0px 0px` })
    watchStart.observe(a)
    watchEnd.observe(b)
    return () => { watchStart.disconnect(); watchEnd.disconnect() }
  }, [start, end])
  return between
}

interface Props {
  car: Car
  variant: number
  price: number
  score: Score
  changes: Changes | null
  pick: (variant: number) => void
  start: RefObject<HTMLElement | null>
  end: RefObject<HTMLElement | null>
  /** The full list of changes, shown when the person opens it. */
  children: ReactNode
}

/** Slim copy of the variant buttons that stays at the top of the screen while you read the features. */
export function QuickBar({ start, end, ...props }: Props) {
  return useBetween(start, end) ? <Bar {...props} /> : null
}

function Bar({ car, variant, price, score, changes, pick, children }: Omit<Props, 'start' | 'end'>) {
  const [open, setOpen] = useState(false)
  const row = usePickedInView(variant)
  return (
    <section className="quick" aria-label="Change variant">
      <div className="quick-row">
        <p className="quick-car">
          <strong>{car.name}</strong> {rupees(price)}
          <b className="pill" data-level-color={levelOf(score).id}>{score.has}/{score.of}</b>
        </p>
        <div className="quick-variants" ref={row}>
          {car.variants.map((v, i) => <button key={v.name} type="button" aria-pressed={i === variant} onClick={() => pick(i)}>{v.name}</button>)}
        </div>
        {changes && (
          <button type="button" className="quick-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
            {changes.added.length} added, {changes.removed.length} removed
          </button>
        )}
      </div>
      {open && changes && children}
    </section>
  )
}
