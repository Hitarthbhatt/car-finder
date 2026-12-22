import { useRef, useState } from 'react'
import { CarPhoto, CarThumb } from './components/CarPhoto'
import { FeatureBoard } from './components/FeatureBoard'
import { FeatureMenu } from './components/FeatureMenu'
import { KeyFacts } from './components/KeyFacts'
import { PricePanel } from './components/PricePanel'
import { QuickBar } from './components/QuickBar'
import { SafetyLine, SafetyRating } from './components/SafetyRating'
import { WhatChanged } from './components/WhatChanged'
import { CARS } from './data/cars'
import type { FeatureId } from './data/features'
import { bestVariant, changesBetween, LEVELS, levelOf, onRoad, scoreOf } from './lib/match'
import { rupees } from './lib/pricing'
import type { Importance, Segment } from './lib/types'
import { usePickedInView } from './lib/usePickedInView'
import { usePreferences } from './lib/usePreferences'

const SEGMENTS: Record<Segment, { name: string; text: string }> = {
  hatchback: { name: 'Hatchback', text: 'Small and low. Easy to drive and park in the city.' },
  compact: { name: 'Compact SUV', text: 'Under 4 metres long. Easier to park.' },
  midsize: { name: 'Mid-size SUV', text: 'Over 4 metres long. More space inside.' },
  large: { name: 'Large SUV', text: 'About 4.6 metres or longer. Most space and road presence.' },
  sedan: { name: 'Sedan', text: 'Lower car with a separate boot.' },
  family: { name: 'Family car, 6 to 8 seats', text: 'Three rows of seats for a big family.' },
}
const BRANDS = [...new Set(CARS.map((c) => c.brand))].sort()

export function App() {
  const [prefs, update] = usePreferences()
  const [search, setSearch] = useState('')
  const [brand, setBrand] = useState('')
  const [segment, setSegment] = useState('')
  const [chosen, setChosen] = useState<{ id: string; variant: number | null; from?: number }>({ id: CARS[0]!.id, variant: null })
  const [menuOpen, setMenuOpen] = useState(false)
  const setImportance = (id: FeatureId, v: Importance) => update({ importance: { ...prefs.importance, [id]: v } })

  const query = search.trim().toLowerCase()
  const matches = CARS.filter(
    (c) => (!brand || c.brand === brand) && (!segment || c.segment === segment) && `${c.brand} ${c.name}`.toLowerCase().includes(query),
  )
  const car = matches.find((c) => c.id === chosen.id) ?? matches[0] ?? CARS.find((c) => c.id === chosen.id)!
  const best = bestVariant(car, prefs)
  const variant = car.id === chosen.id && chosen.variant !== null ? chosen.variant : best
  const score = scoreOf(car, variant, prefs)
  const level = levelOf(score)
  const price = onRoad(car, variant, prefs)
  const left = prefs.budget - price

  const variantsRef = useRef<HTMLElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const variantRow = usePickedInView(`${car.id} ${variant}`)
  const pick = (i: number) => { if (i !== variant) setChosen({ id: car.id, variant: i, from: variant }) }
  const from = car.id === chosen.id ? chosen.from : undefined
  const changes = from === undefined ? null : changesBetween(car, from, variant, prefs)
  const whatChanged = from !== undefined && changes && (
    <WhatChanged from={car.variants[from]!.name} to={car.variants[variant]!.name} changes={changes} priceChange={price - onRoad(car, from, prefs)} />
  )

  const segments = (Object.keys(SEGMENTS) as Segment[])
    .map((key) => ({
      key,
      cars: matches
        .filter((c) => c.segment === key)
        .map((c) => {
          const v = c === car ? variant : bestVariant(c, prefs)
          return { car: c, variant: v, price: onRoad(c, v, prefs), score: scoreOf(c, v, prefs), over: onRoad(c, v, prefs) > prefs.budget }
        })
        .sort((a, b) => Number(a.over) - Number(b.over) || b.score.has - a.score.has || a.price - b.price),
    }))
    .filter((s) => s.cars.length)

  return (
    <>
      <div className="top" data-level-color={level.id}>
        <header className="filters">
          <input type="search" aria-label="Search car or company" placeholder="Search car or company" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select aria-label="Company" value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">All companies</option>
            {BRANDS.map((b) => <option key={b}>{b}</option>)}
          </select>
          <select aria-label="Segment" value={segment} onChange={(e) => setSegment(e.target.value)}>
            <option value="">All segments</option>
            {Object.entries(SEGMENTS).map(([key, s]) => <option key={key} value={key}>{s.name}</option>)}
          </select>
          <label className="budget">
            <span>My budget</span>
            <input type="range" min="8" max="26" step="0.5" value={prefs.budget} onChange={(e) => update({ budget: Number(e.target.value) })} />
            <strong>₹{prefs.budget} L</strong>
          </label>
          <button type="button" className="primary" aria-haspopup="dialog" onClick={() => setMenuOpen(true)}>
            Choose features{prefs.ticked.length > 0 && ` (${prefs.ticked.length})`}
          </button>
        </header>

        <main>
          <section className="hero" aria-label="Selected car">
            <div className="hero-text">
              <p className="brand">{car.brand}</p>
              <h1>{car.name}</h1>
              <p>{car.variants[variant]!.name}, {car.variants[variant]!.engine}<br />{SEGMENTS[car.segment].name}, automatic</p>
              <p className="verdict" data-over={left < 0} aria-live="polite">
                <strong>{left < 0 ? 'Over your budget' : level.verdict}</strong>
                {left < 0 ? `This variant costs ${rupees(-left)} more than you have.` : `It leaves ${rupees(left)} of your ₹${prefs.budget} L budget.`}
              </p>
            </div>
            <CarPhoto key={car.id} car={car} />
            <div className="hero-score">
              <p className="score" aria-hidden="true">{score.has}<span>/{score.of}</span></p>
              <p>
                It has {score.has} of the {score.of} {prefs.ticked.length ? 'features you ticked' : 'important features'}.
                {score.unknown > 0 && ` ${score.unknown} more not confirmed.`}
              </p>
              <SafetyRating car={car} variant={variant} />
            </div>
          </section>

          <section aria-labelledby="variants-title" ref={variantsRef}>
            <h2 id="variants-title" className="small-title">Automatic variants</h2>
            <div className="variants" ref={variantRow}>
              {car.variants.map((v, i) => {
                const s = scoreOf(car, i, prefs)
                const p = onRoad(car, i, prefs)
                return (
                  <button key={v.name} type="button" aria-pressed={i === variant} onClick={() => pick(i)}>
                    <strong>{v.name}</strong>
                    <span>{rupees(p)} on-road</span>
                    <span className="variant-score"><b className="pill" data-level-color={levelOf(s).id}>{s.has}/{s.of}</b>{p > prefs.budget ? 'Over budget' : i === best ? 'Best for you' : ''}</span>
                  </button>
                )
              })}
            </div>
            <div aria-live="polite">
              {whatChanged || (car.variants.length > 1 && <p className="changes">Pick another variant to see what it adds and removes.</p>)}
            </div>
          </section>

          <PricePanel car={car} variant={variant} prefs={prefs} update={update} />
        </main>
      </div>

      <QuickBar key={car.id} car={car} variant={variant} price={price} score={score} changes={changes} pick={pick} start={variantsRef} end={detailsRef}>{whatChanged}</QuickBar>
      <div ref={detailsRef}>
        <FeatureBoard car={car} variant={variant} prefs={prefs} changes={changes} setImportance={setImportance} />
        <KeyFacts car={car} variant={variant} />
      </div>

      <section className="block" aria-labelledby="segments-title">
        <h2 id="segments-title">Cars by segment</h2>
        <ul className="key" aria-label="What the colours mean">
          {LEVELS.map((l, i) => (
            <li key={l.id}>
              <i data-level-color={l.id} />
              {l.from ? `${l.from}% or more` : `Under ${LEVELS[i - 1]!.from}%`}
            </li>
          ))}
          <li>of the {prefs.ticked.length ? 'features you ticked' : 'important features'}</li>
        </ul>
        <div className="segments">
          {segments.map(({ key, cars }) => (
            <div key={key} data-segment={key}>
              <h3>{SEGMENTS[key].name}</h3>
              <p>{SEGMENTS[key].text}</p>
              <div className="cards">
                {cars.map((c) => (
                  <button key={c.car.id} type="button" className="card" data-level-color={levelOf(c.score).id} aria-pressed={c.car === car} onClick={() => { setChosen({ id: c.car.id, variant: null }); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>
                    <CarThumb car={c.car} />
                    <span className="card-title"><strong>{c.car.name}</strong><b className="pill">{c.score.has}/{c.score.of}</b></span>
                    <span>{c.car.variants[c.variant]!.name}</span>
                    <span className={c.over ? 'over' : undefined}>{c.over ? `${rupees(c.price - prefs.budget)} over budget` : `${rupees(c.price)} on-road`}</span>
                    <SafetyLine car={c.car} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {!matches.length && <p className="empty">No car matches. Clear the search or pick another company.</p>}
      </section>

      <footer className="notes">
        {car.name} ex-showroom prices: {car.priceSource}. Insurance and other fees are estimates. State tax uses published 2026
        rates and can change, so ask the dealer for a final quote.
      </footer>

      {menuOpen && <FeatureMenu car={car} variant={variant} prefs={prefs} update={update} setImportance={setImportance} onClose={() => setMenuOpen(false)} />}
    </>
  )
}
