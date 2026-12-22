import { useState } from 'react'
import type { Car, Photo } from '../lib/types'

const fileUrl = (file: string, width: number) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`
const pageUrl = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`

/** Photo loaded live from Wikimedia Commons. Nothing is stored in this project. */
function LivePhoto({ photo, alt, width }: { photo: Photo; alt: string; width: number }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  if (state === 'failed') return <p className="photo-message">The photo did not load. Check your internet connection.</p>
  return (
    <>
      {state === 'loading' && <p className="photo-message">Loading photo</p>}
      <img src={fileUrl(photo.file, width)} alt={alt} referrerPolicy="no-referrer" data-ready={state === 'ready'} onLoad={() => setState('ready')} onError={() => setState('failed')} />
    </>
  )
}

export function CarThumb({ car }: { car: Car }) {
  const [failed, setFailed] = useState(false)
  const photo = car.photos[0]
  const src = photo ? fileUrl(photo.file, 330) : car.video && `https://i.ytimg.com/vi/${car.video.id}/mqdefault.jpg`
  return (
    <span className="thumb">
      {src && !failed && <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />}
      {!src && <span className="no-photo">No photo yet</span>}
      {photo?.similar && <b className="similar">Similar car</b>}
    </span>
  )
}

export function CarPhoto({ car }: { car: Car }) {
  const [index, setIndex] = useState(0)
  const photo = car.photos[index] ?? car.photos[0]
  const video = photo ? undefined : car.video
  return (
    <figure className="photo">
      <div className="photo-frame" data-empty={!photo && !video}>
        {photo && <LivePhoto key={photo.file} photo={photo} alt={`${car.brand} ${car.name}, ${photo.label}`} width={photo.width} />}
        {video && <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`} title={`${car.brand} ${car.name} video`} allow="fullscreen; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" />}
        {!photo && !video && <p className="photo-message">No free photo of the current {car.name} yet. Use the link below to see it.</p>}
        {photo?.similar && <b className="similar">Similar car</b>}
      </div>
      <div className="photo-actions">
        {car.photos.length > 1 && car.photos.map((p, i) => (
          <button key={p.file} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{p.label}</button>
        ))}
        <a href={car.officialUrl} target="_blank" rel="noreferrer">See it on {car.brand}'s website</a>
      </div>
      {photo && (
        <figcaption>
          {photo.note} Photo: <a href={pageUrl(photo.file)} target="_blank" rel="noreferrer">{photo.by}</a>, {photo.licence}, Wikimedia Commons
        </figcaption>
      )}
      {video && (
        <figcaption>
          No free photo of the current {car.name} exists yet, so this is a video. Video: <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">{video.by}</a>, YouTube
        </figcaption>
      )}
    </figure>
  )
}
