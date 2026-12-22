import { useState } from 'react'
import { commonsImage, commonsPage } from '../lib/commons'
import type { Car, Photo } from '../lib/types'

const isFree = (photo: Photo) => 'file' in photo
const srcOf = (photo: Photo, width?: number) => ('file' in photo ? commonsImage(photo.file, width ?? photo.width) : photo.url)

/** Photo loaded live from its own website. Nothing is stored in this project. */
function LivePhoto({ photo, alt }: { photo: Photo; alt: string }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  if (state === 'failed')
    return (
      <p className="photo-message">
        {isFree(photo) ? 'The photo did not load. Check your internet connection.' : `The photo did not load. ${photo.by} may have moved it. Use the link below to see the car.`}
      </p>
    )
  return (
    <>
      {state === 'loading' && <p className="photo-message">Loading photo</p>}
      <img src={srcOf(photo)} alt={alt} data-whole={photo.whole} referrerPolicy="no-referrer" data-ready={state === 'ready'} onLoad={() => setState('ready')} onError={() => setState('failed')} />
    </>
  )
}

export function CarThumb({ car }: { car: Car }) {
  const [failed, setFailed] = useState(false)
  const photo = car.photos[0]
  return (
    <span className="thumb">
      {photo && !failed && <img src={srcOf(photo, 330)} alt="" data-whole={photo.whole} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />}
      {(!photo || failed) && <span className="no-photo">{photo ? 'Photo did not load' : 'No photo yet'}</span>}
      {photo?.similar && <b className="similar">Similar car</b>}
    </span>
  )
}

export function CarPhoto({ car }: { car: Car }) {
  const [index, setIndex] = useState(0)
  const photo = car.photos[index] ?? car.photos[0]
  return (
    <figure className="photo">
      <div className="photo-frame" data-empty={!photo}>
        {photo && <LivePhoto key={srcOf(photo)} photo={photo} alt={`${car.brand} ${car.name}, ${photo.label}`} />}
        {!photo && <p className="photo-message">No photo of the current {car.name} yet. Use the link below to see it.</p>}
        {photo?.similar && <b className="similar">Similar car</b>}
      </div>
      <figcaption>
        {car.photos.length > 1 && car.photos.map((p, i) => (
          <button key={srcOf(p)} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{p.label}</button>
        ))}
        {photo && 'file' in photo && (
          <span>
            {photo.note} Photo: <a href={commonsPage(photo.file)} target="_blank" rel="noreferrer">{photo.by}</a>, {photo.licence}, Wikimedia Commons
          </span>
        )}
        {photo && 'url' in photo && <span>{photo.note} Photo: © {photo.by}, shown from their website</span>}
        <a className="official" href={car.officialUrl} target="_blank" rel="noreferrer">See it on {car.brand}'s website</a>
      </figcaption>
    </figure>
  )
}
