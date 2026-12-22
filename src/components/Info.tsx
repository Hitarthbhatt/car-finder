import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { FEATURE_HELP, type Help } from '../data/featureHelp'
import { FEATURE_PHOTOS, type FeaturePhoto } from '../data/featurePhotos'
import type { FeatureId } from '../data/features'
import { commonsImage, commonsPage } from '../lib/commons'

const GAP = 8
const HOVER_DELAY = 250
/** Same width as in styles.css: small screens get a sheet at the bottom instead of a popup next to the button. */
const SMALL_SCREEN = '(max-width: 620px)'

function Photo({ photo, name }: { photo: FeaturePhoto; name: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <figure>
      <img src={commonsImage(photo.file, 500)} alt={`${name}. ${photo.show}`} data-fit={photo.whole ? 'contain' : 'cover'} referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      <figcaption>{photo.show}</figcaption>
      <small>
        Photo: <a href={commonsPage(photo.file)} target="_blank" rel="noreferrer">{photo.by}</a>, {photo.licence}, Wikimedia Commons
      </small>
    </figure>
  )
}

/** Closes the popup that is open now, so only one shows at a time. */
let closeCurrent: (() => void) | null = null

function placeNextTo(box: HTMLElement, at: DOMRect) {
  const { offsetWidth: w, offsetHeight: h } = box
  const clamp = (v: number, size: number, max: number) => Math.max(GAP, Math.min(v, max - size - GAP))
  let left = clamp(at.left + at.width / 2 - w / 2, w, innerWidth)
  let top = at.bottom + GAP
  if (top + h > innerHeight - GAP) top = at.top - GAP - h
  if (top < GAP) {
    // No room below or above: open beside the button, so its row stays readable.
    top = clamp(at.top + at.height / 2 - h / 2, h, innerHeight)
    if (at.right + GAP + w <= innerWidth - GAP) left = at.right + GAP
    else if (at.left - GAP - w >= GAP) left = at.left - GAP - w
  }
  box.style.left = `${left}px`
  box.style.top = `${top}px`
}

/** The "i" button. A mouse opens the popup by pointing at it; a click, tap or key press keeps it open. */
export function Info({ name, help, photo }: { name: string; help: Help; photo?: FeaturePhoto }) {
  const [open, setOpen] = useState<'peek' | 'kept' | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const popupId = useId()

  const later = (action: () => void) => {
    clearTimeout(timer.current)
    timer.current = window.setTimeout(action, HOVER_DELAY)
  }
  const peek = () => later(() => setOpen((o) => o ?? 'peek'))
  const leave = () => later(() => setOpen((o) => (o === 'peek' ? null : o)))
  useEffect(() => () => clearTimeout(timer.current), [])

  // The browser's own popover keeps it above everything, also above the Choose features menu.
  useLayoutEffect(() => {
    const box = popup.current
    const at = button.current?.getBoundingClientRect()
    if (!open || !box || !at) return
    closeCurrent?.()
    const closeThis = () => setOpen(null)
    closeCurrent = closeThis
    if (!box.matches(':popover-open')) box.showPopover()
    const small = matchMedia(SMALL_SCREEN).matches
    if (!small) placeNextTo(box, at)
    const close = (e: Event) => {
      if (e.type === 'scroll' && box.contains(e.target as Node)) return
      if (e.type === 'pointerdown' && (box.contains(e.target as Node) || button.current?.contains(e.target as Node))) return
      setOpen(null)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // Close only this popup, not the menu behind it.
      e.preventDefault()
      e.stopPropagation()
      setOpen(null)
    }
    if (!small) {
      document.addEventListener('scroll', close, true)
      window.addEventListener('resize', close)
    }
    document.addEventListener('pointerdown', close, true)
    window.addEventListener('keydown', esc, true)
    return () => {
      if (closeCurrent === closeThis) closeCurrent = null
      document.removeEventListener('scroll', close, true)
      document.removeEventListener('pointerdown', close, true)
      window.removeEventListener('resize', close)
      window.removeEventListener('keydown', esc, true)
    }
  }, [open])

  return (
    <>
      <button
        ref={button}
        type="button"
        className="info"
        aria-label={`What is ${name}?`}
        aria-expanded={!!open}
        aria-controls={open ? popupId : undefined}
        onPointerEnter={(e) => e.pointerType === 'mouse' && peek()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
        onClick={() => {
          clearTimeout(timer.current)
          setOpen(open === 'kept' ? null : 'kept')
        }}
      >
        <span aria-hidden="true">i</span>
      </button>
      {open && (
        <div ref={popup} id={popupId} popover="manual" className="info-popup" role="group" aria-label={name} onPointerEnter={() => clearTimeout(timer.current)} onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}>
          <header>
            <strong>{name}</strong>
            <button type="button" className="info-close" aria-label="Close" onClick={() => { setOpen(null); button.current?.focus() }}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
            </button>
          </header>
          {photo && <Photo photo={photo} name={name} />}
          <p>{help.what}</p>
          <p className="info-example"><b>Example:</b> {help.example}</p>
        </div>
      )}
    </>
  )
}

export function FeatureInfo({ id, name }: { id: FeatureId; name: string }) {
  return <Info name={name} help={FEATURE_HELP[id]} photo={FEATURE_PHOTOS[id]} />
}
