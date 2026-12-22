import { useLayoutEffect, useRef } from 'react'

/** Keeps the picked button visible inside a row that scrolls sideways. It never moves the page itself. */
export function usePickedInView(picked: unknown) {
  const row = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const box = row.current
    const button = box?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!box || !button) return
    const [b, r] = [button.getBoundingClientRect(), box.getBoundingClientRect()]
    if (b.left < r.left || b.right > r.right) box.scrollLeft += b.left - r.left - (r.width - b.width) / 2
  }, [picked])
  return row
}
