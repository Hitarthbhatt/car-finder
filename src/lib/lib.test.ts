import { describe, expect, it } from 'vitest'
import { CARS } from '../data/cars'
import { MORE_CARS } from '../data/moreCars'
import { SAFETY } from '../data/safety'
import { DRIVING } from '../data/driving'
import { FACT_HELP } from '../data/factHelp'
import { SPECS } from '../data/specs'
import { FEATURE_HELP } from '../data/featureHelp'
import { FEATURE_PHOTOS } from '../data/featurePhotos'
import { FEATURES } from '../data/features'
import { drivingOf, factsOf } from './facts'
import { availability, bestVariant, changesBetween, importanceOf, levelOf, scoreOf, visibleFeatures } from './match'
import { bhTax, priceOf, rupees, stateTax } from './pricing'
import type { Preferences } from './types'
import { DEFAULTS, readPreferences } from './usePreferences'

const car = (id: string) => CARS.find((c) => c.id === id)!
const at = (id: string, name: string) => car(id).variants.findIndex((v) => v.name === name)
const has = (id: string, name: string, f: (typeof FEATURES)[number]['id']) => availability(car(id), at(id, name), f)
const prefs = (p: Partial<Preferences> = {}): Preferences => ({ ...DEFAULTS, ...p })

describe('car data', () => {
  it.each(CARS.map((c) => [c.name, c] as const))('%s has one valid mark per variant for every feature', (_, c) => {
    expect(Object.keys(c.features).sort()).toEqual(FEATURES.map((f) => f.id).sort())
    for (const marks of Object.values(c.features)) expect(marks).toMatch(new RegExp(`^[yn?]{${c.variants.length}}$`))
  })
  it('matches facts checked in the sources', () => {
    expect(has('seltos', 'GTX', 'adas')).toBe('no')
    expect(has('seltos', 'GTX (A)', 'adas')).toBe('yes')
    expect(has('victoris', 'ZXi+', 'pano')).toBe('no')
    expect(has('victoris', 'ZXi (O)', 'pano')).toBe('yes')
    expect(has('brezza', 'VXi', 'cam')).toBe('no')
    expect(has('xuv', 'AX5', 'cruise')).toBe('yes')
    expect(has('creta', 'King', 'tpms')).toBe('yes')
    expect(has('victoris', 'VXi', 'adas')).toBe('no')
    expect(has('kylaq', 'Classic+', 'sun')).toBe('yes')
    expect(has('kylaq', 'Classic+', 'touch')).toBe('no')
    expect(has('taigun', 'Highline 1.0 TSI AT', 'sun')).toBe('no')
    expect(has('glanza', 'S', 'cam')).toBe('no')
    expect(has('magnite', 'Tekna AMT', 'c360')).toBe('yes')
    expect(has('gravite', 'N-Connecta', 'cruise')).toBe('no')
    expect(has('swift', 'ZXi', 'cruise')).toBe('no')
    expect(has('swift', 'ZXi+', 'cruise')).toBe('yes')
    expect(has('dzire', 'VXi', 'rac')).toBe('yes')
    expect(has('exter', 'HX4+', 'sun')).toBe('yes')
    expect(has('punch', 'Adventure', 'c360')).toBe('yes')
    expect(has('altroz', 'Pure', 'sun')).toBe('no')
    expect(has('amaze', 'V', 'cam')).toBe('no')
    expect(has('comet', 'Excite', 'air')).toBe('no')
  })
  it('matches the company brochures where the car sites disagreed', () => {
    expect(has('sierra', 'Adventure+ L', 'blind')).toBe('yes')
    expect(has('victoris', 'VXi', 'fold')).toBe('yes')
    expect(has('victoris', 'ZXi+', 'fold')).toBe('yes')
    expect(has('duster', 'Hybrid Techno', 'alloy')).toBe('no')
    expect(has('duster', 'Hybrid Emotion', 'alloy')).toBe('yes')
    expect(has('thar-roxx', 'Star Edition AT 4x2', 'pano')).toBe('yes')
    expect(has('elevate', 'VX', 'leather')).toBe('no')
    expect(has('virtus', 'Highline Plus', 'sun')).toBe('yes')
    expect(has('virtus', 'GT Line', 'pseat')).toBe('no')
    expect(has('xuv-7xo', 'AX5', 'alloy')).toBe('no')
    expect(has('zs-ev', 'Exclusive Plus', 'c360')).toBe('yes')
    expect(has('triber', 'Emotion', 'cruise')).toBe('unknown')
    expect(has('victoris', 'ZXi+', 'paddle')).toBe('yes')
    expect(has('victoris', 'ZXi+ Strong Hybrid', 'paddle')).toBe('no')
    expect(has('thar-roxx', 'Star Edition AT 4x2', 'epb')).toBe('no')
    expect(has('punch-ev', 'Empowered 40', 'dim')).toBe('no')
    expect(has('punch-ev', 'Empowered + S 40', 'dim')).toBe('yes')
    expect(has('urban-cruiser-hyryder', 'Petrol S Hybrid', 'fold')).toBe('yes')
    expect(has('rumion', 'V', 'ahl')).toBe('yes')
    expect(has('glanza', 'V', 'vent')).toBe('no')
    expect(has('tigor-ev', 'XT', 'cam')).toBe('no')
    expect(has('wagon-r', 'ZXi+', 'cam')).toBe('no')
    expect(has('exter', 'HX10', 'leather')).toBe('no')
    expect(car('xuv400').variants.map((v) => v.engine.match(/\d+ km/)![0])).toEqual(['375 km', '375 km', '456 km'])
  })
})

describe('car list', () => {
  it('has unique car ids, and unique variant names inside each car', () => {
    expect(new Set(CARS.map((c) => c.id)).size).toBe(CARS.length)
    for (const c of CARS) expect(new Set(c.variants.map((v) => v.name)).size, c.name).toBe(c.variants.length)
  })
  it('never contradicts itself', () => {
    for (const c of CARS)
      c.variants.forEach((v, i) => {
        const yes = (f: (typeof FEATURES)[number]['id']) => c.features[f][i] === 'y'
        if (yes('pano')) expect(yes('sun'), `${c.name} ${v.name}`).toBe(true)
        if (yes('c360')) expect(yes('cam'), `${c.name} ${v.name}`).toBe(true)
        if (yes('dual')) expect(yes('clim'), `${c.name} ${v.name}`).toBe(true)
      })
  })
  it('lists variants from cheapest to costliest, with prices that make sense', () => {
    for (const c of CARS) for (const v of c.variants) expect(v.exShowroom, `${c.name} ${v.name}`).toBeGreaterThan(6.5)
    for (const c of MORE_CARS) expect(c.variants.map((v) => v.exShowroom), c.name).toEqual(c.variants.map((v) => v.exShowroom).sort((a, b) => a - b))
  })
  it('credits every photo, never shows an old shape, and explains photos of similar cars', () => {
    for (const c of CARS) {
      for (const p of c.photos) {
        expect(p.by, c.name).toBeTruthy()
        if ('file' in p) expect(p.licence, `${c.name} ${p.file}`).toBeTruthy()
        else expect(p.url, c.name).toMatch(/^https:/)
        if (p.similar) expect(p.note, c.name).toBeTruthy()
        expect(p.note ?? '', c.name).not.toMatch(/older|before the|had before/)
        expect(p.label, c.name).toMatch(/^(Front|Back|Side|Another angle|Front, second photo|Similar car)$/)
      }
    }
  })
  it('has a photo of every car', () => {
    expect(CARS.filter((c) => !c.photos.length).map((c) => c.name)).toEqual([])
  })
  it('has no diesel', () => {
    for (const c of CARS) for (const v of c.variants) expect(`${v.name} ${v.engine}`).not.toMatch(/diesel/i)
  })
})

describe('feature explanations', () => {
  it.each(FEATURES.map((f) => [f.name, f] as const))('%s is explained in short, simple text', (_, f) => {
    const { what, example } = FEATURE_HELP[f.id]
    expect(what.length).toBeGreaterThan(30)
    expect(example.length).toBeGreaterThan(30)
    for (const sentence of `${what} ${example}`.split(/[.?!] /)) expect(sentence.split(' ').length, sentence).toBeLessThanOrEqual(31)
  })
  it('credit every example photo', () => {
    for (const p of Object.values(FEATURE_PHOTOS)) expect(p.by && p.licence && p.show, p.file).toBeTruthy()
  })
})

describe('starting groups', () => {
  it('are the ones the owner picked', () => {
    const names = (level: string) => FEATURES.filter((f) => f.importance === level).map((f) => f.id).sort()
    expect(names('important')).toEqual(['air', 'cam', 'clim', 'cp', 'defog', 'descent', 'emir', 'esc', 'fold', 'led', 'rac', 'touch', 'tpms', 'wiper'])
    expect(names('not')).toEqual(['awip', 'conn', 'cruise', 'dual', 'modes', 'paddle', 'pano', 'pseat', 'rails', 'spk', 'sun', 'tail', 'usbc'])
    expect(names('good')).toHaveLength(19)
  })
  it('replace groups saved before they changed, but keep budget and state', () => {
    expect(readPreferences('{"importance":{"cruise":"important"},"budget":12,"state":"Karnataka"}')).toMatchObject({ importance: {}, budget: 12, state: 'Karnataka' })
  })
})

describe('safety ratings', () => {
  it('belong to a listed car and stay between 0 and 5 stars', () => {
    for (const [id, s] of Object.entries(SAFETY)) {
      expect(car(id), id).toBeDefined()
      for (const stars of [s!.adult, s!.child]) expect([0, 1, 2, 3, 4, 5], id).toContain(stars)
    }
  })
  it('match the published results', () => {
    expect(SAFETY.baleno).toMatchObject({ adult: 4, child: 3 })
    expect(SAFETY.amaze).toMatchObject({ adult: 5, child: 4 })
    expect(SAFETY['scorpio-n']).toMatchObject({ adult: 5, child: 3 })
    // The 2022 Swift test was of the previous car, so the current one counts as not tested.
    expect(SAFETY.swift).toBeUndefined()
  })
})

describe('pricing', () => {
  const s = car('sierra')
  const pure = s.variants[0]!
  it('adds up the Delhi on-road price', () => {
    // 14.59 + 10% tax + 4.2% insurance + 0.15
    expect(priceOf(s, pure, prefs()).onRoad).toBe(16.81)
  })
  it.each([['Delhi', 10], ['Haryana', 8], ['Maharashtra', 12], ['Uttar Pradesh', 11]])('%s charges %i%% on this car', (state, percent) => {
    expect(stateTax(s, pure, state)).toBeCloseTo((14.59 * percent) / 100)
  })
  it('matches Autocar India road tax in Karnataka and Telangana', () => {
    // Creta EX (O): their figure includes a 1,000 rupee fee in Karnataka, which the app counts under other fees.
    const c = car('creta')
    const v = c.variants[at('creta', 'EX (O)')]!
    expect(stateTax(c, v, 'Karnataka')).toBeCloseTo(v.exShowroom * 0.1887)
    expect(stateTax(c, v, 'Telangana')).toBeCloseTo(v.exShowroom * 0.18 + 0.05)
  })
  it('matches CarDekho Jaipur road tax in Rajasthan', () => {
    const tax = (exShowroom: number, engine: string) => Math.round(stateTax(car('creta'), { name: '', exShowroom, engine }, 'Rajasthan') * 100000)
    expect(tax(10.957, '1.5 petrol, MT')).toBe(125766)
    expect(tax(12.117, '1.5 petrol, MT')).toBe(138816)
    expect(tax(12.82, '1.5 petrol, MT')).toBe(146725)
    // Up to 1200 cc the rate is 9%.
    expect(tax(10, '1.2 turbo petrol, AT')).toBe(103750)
  })
  it('charges no road tax on electric cars in Rajasthan', () => {
    const c = car('nexon-ev')
    expect(stateTax(c, c.variants[0]!, 'Rajasthan')).toBe(0)
  })
  it('can read the engine size of every petrol car', () => {
    for (const c of CARS) if (!c.electric) for (const v of c.variants) expect(parseFloat(v.engine), `${c.name} ${v.name}`).toBeGreaterThan(0.9)
  })
  it('uses the lower Delhi rate up to 10 lakh', () => {
    const n = car('nexon')
    expect(stateTax(n, n.variants[0]!, 'Delhi')).toBeCloseTo(n.variants[0]!.exShowroom * 0.07)
  })
  it('works out BH tax on the price before GST', () => {
    expect(bhTax(s, pure)).toBeCloseTo((((14.59 / 1.4) * 0.1 * 1.25) / 15) * 2)
    const n = car('nexon')
    expect(bhTax(n, n.variants[0]!)).toBeCloseTo((((n.variants[0]!.exShowroom / 1.18) * 0.08 * 1.25) / 15) * 2)
  })
  it('charges electric cars less', () => {
    const w = car('windsor')
    const excite = w.variants[0]!
    expect(stateTax(w, excite, 'Delhi')).toBe(0)
    expect(stateTax(w, excite, 'Gujarat')).toBeCloseTo(14.85 / 1.05 / 100)
    // Autocar India shows a BH tax of 18,855 rupees for this variant.
    expect(bhTax(w, excite)).toBeCloseTo(0.18855, 3)
  })
  it('writes rupees clearly', () => {
    expect(rupees(14.49)).toBe('₹14.49 L')
    expect(rupees(0.6086)).toBe('₹60,900')
  })
})

describe('matching', () => {
  const s = car('sierra')
  it('scores important features by default', () => expect(scoreOf(s, 0, prefs())).toEqual({ has: 11, of: 14, unknown: 1 }))
  it('shows all 46 features until something is ticked', () => {
    expect(visibleFeatures(prefs())).toHaveLength(46)
    expect(visibleFeatures(prefs({ ticked: ['sun', 'cam'] })).map((f) => f.id)).toEqual(['cam', 'sun'])
  })
  it('scores only ticked features, whatever their importance', () => expect(scoreOf(s, 0, prefs({ ticked: ['sun', 'cam'] }))).toEqual({ has: 1, of: 2, unknown: 0 }))
  it('never divides by zero when nothing is important', () => {
    const importance = Object.fromEntries(FEATURES.map((f) => [f.id, 'not' as const]))
    expect(scoreOf(s, 0, prefs({ importance })).of).toBe(46)
  })
  it('does not count unconfirmed features as available', () => {
    const only = prefs({ ticked: FEATURES.filter((f) => s.features[f.id][0] === '?').map((f) => f.id) })
    expect(only.ticked.length).toBeGreaterThan(0)
    expect(scoreOf(s, 0, only)).toEqual({ has: 0, of: only.ticked.length, unknown: only.ticked.length })
  })
  it.each([15, 17, 19, 22])('picks the best variant inside a budget of %i lakh', (budget) => {
    const p = prefs({ budget })
    for (const c of CARS) {
      const price = (i: number) => priceOf(c, c.variants[i]!, p).onRoad
      const inside = c.variants.map((_, i) => i).filter((i) => price(i) <= budget)
      if (!inside.length) continue
      const best = bestVariant(c, p)
      const top = Math.max(...inside.map((i) => scoreOf(c, i, p).has))
      expect(inside, c.name).toContain(best)
      expect(scoreOf(c, best, p).has, c.name).toBe(top)
      expect(price(best), c.name).toBe(Math.min(...inside.filter((i) => scoreOf(c, i, p).has === top).map(price)))
    }
  })
  it('falls back to the cheapest variant when nothing fits the budget', () => {
    expect(bestVariant(s, prefs({ budget: 10 }))).toBe(0)
  })
})

describe('what changes between variants', () => {
  const ids = (list: { id: string }[]) => list.map((f) => f.id).sort()
  it('finds what a dearer variant adds, and the reverse as removed', () => {
    const [from, to] = [at('seltos', 'GTX'), at('seltos', 'GTX (A)')]
    expect(ids(changesBetween(car('seltos'), from, to, prefs()).added)).toContain('adas')
    expect(ids(changesBetween(car('seltos'), to, from, prefs()).removed)).toContain('adas')
  })
  it('never calls an unconfirmed feature added or removed, for any pair of variants', () => {
    for (const c of CARS) for (let i = 1; i < c.variants.length; i++) {
      const there = changesBetween(c, i - 1, i, prefs())
      const back = changesBetween(c, i, i - 1, prefs())
      for (const f of there.added) expect([availability(c, i - 1, f.id), availability(c, i, f.id)], `${c.name} ${f.id}`).toEqual(['no', 'yes'])
      for (const f of there.unsure) expect([availability(c, i - 1, f.id), availability(c, i, f.id)], `${c.name} ${f.id}`).toContain('unknown')
      expect(ids(back.removed), c.name).toEqual(ids(there.added))
      expect(ids(back.added), c.name).toEqual(ids(there.removed))
    }
  })
  it('lists important features first and only the ticked ones when some are ticked', () => {
    const c = car('seltos')
    const p = prefs()
    const levels = changesBetween(c, 0, c.variants.length - 1, p).added.map((f) => ['important', 'good', 'not'].indexOf(importanceOf(f, p)))
    expect(levels.length).toBeGreaterThan(1)
    expect(levels).toEqual([...levels].sort())
    const ticked = changesBetween(c, at('seltos', 'GTX'), at('seltos', 'GTX (A)'), prefs({ ticked: ['adas'] }))
    expect(ids([...ticked.added, ...ticked.removed, ...ticked.unsure])).toEqual(['adas'])
  })
  it('has no changes between a variant and itself', () => {
    expect(changesBetween(car('creta'), 2, 2, prefs())).toEqual({ added: [], removed: [], unsure: [] })
  })
})

describe('score colours', () => {
  const color = (has: number, of: number) => levelOf({ has, of, unknown: 0 }).id
  it('step from green to red', () => {
    expect([14, 12, 11, 9, 8, 6, 5, 0].map((n) => color(n, 14))).toEqual(['green', 'green', 'yellow', 'yellow', 'orange', 'orange', 'red', 'red'])
  })
  it('depend on the share, not on how many features are counted', () => {
    for (const of of [5, 10, 15, 20, 45]) {
      expect([1, 0.8, 0.6, 0.4, 0.2].map((share) => color(Math.round(share * of), of)), `${of}`).toEqual(['green', 'green', 'yellow', 'orange', 'red'])
    }
    expect([3, 2, 1, 0].map((n) => color(n, 3))).toEqual(['green', 'yellow', 'red', 'red'])
  })
})

describe('saved choices', () => {
  it('survives missing, broken or outdated data', () => {
    expect(readPreferences(null)).toEqual(DEFAULTS)
    expect(readPreferences('not json')).toEqual(DEFAULTS)
    expect(readPreferences('null')).toEqual(DEFAULTS)
    expect(readPreferences('{"groups":2,"ticked":["cam","gone"],"importance":{"gone":"not","cam":"good","sun":"x"},"budget":999,"state":"Goa"}')).toEqual({ ...DEFAULTS, ticked: ['cam'], importance: { cam: 'good' } })
  })
})

describe('spec page data', () => {
  const fact = (id: string, variant: string, name: string) => factsOf(car(id), at(id, variant)).find((f) => f.name === name)?.value
  it('has one entry per variant for every car, and no spare cars', () => {
    expect(Object.keys(SPECS).sort()).toEqual(CARS.map((c) => c.id).sort())
    for (const c of CARS)
      for (const value of Object.values(SPECS[c.id]!)) if (Array.isArray(value)) expect(value.length, c.name).toBe(c.variants.length)
  })
  it('has driving facts for every variant of every car', () => {
    expect(Object.keys(DRIVING).sort()).toEqual(CARS.map((c) => c.id).sort())
    for (const c of CARS) {
      const { traction, ...rest } = DRIVING[c.id]!
      expect(traction, c.name).toMatch(new RegExp(`^[yn?]{${c.variants.length}}$`))
      for (const value of Object.values(rest)) if (Array.isArray(value)) expect(value.length, c.name).toBe(c.variants.length)
    }
  })
  it('has RPM that fits the power and torque', () => {
    const at = <T,>(value: T | T[], i: number) => (Array.isArray(value) ? value[i] : value)
    let checked = 0
    for (const c of CARS)
      c.variants.forEach((v, i) => {
        const [rpm, hp, nm] = [at(DRIVING[c.id]!.powerRpm, i), at(SPECS[c.id]!.power, i), at(SPECS[c.id]!.torque, i)]
        if (c.electric) expect(rpm, c.name).toBeNull()
        if (typeof rpm !== 'string' || !hp || !nm) return
        checked++
        // Power is torque times engine speed, so the torque at full power can never be above the highest torque.
        const needed = (Number(hp) * 7127) / Number(rpm.split('-')[0])
        expect(needed, `${c.name} ${v.name}`).toBeLessThan(Number(nm) * 1.03)
        expect(needed, `${c.name} ${v.name}`).toBeGreaterThan(Number(nm) * 0.6)
      })
    expect(checked).toBeGreaterThan(300)
  })
  it('shows RPM and driving facts, each with an explanation', () => {
    const swift = factsOf(car('swift'), at('swift', 'ZXi'))
    expect(swift[0]!.detail).toBe('at 5,700 rpm')
    expect(factsOf(car('comet'), 0)[0]!.detail).toBeUndefined()
    const drive = (id: string, i: number, name: string) => drivingOf(car(id), i).find((f) => f.name === name)?.value
    expect(drive('jimny', 0, 'Wheel drive')).toBe('All four wheels')
    expect(drive('comet', 0, 'Wheel drive')).toBe('Rear wheels')
    expect(drive('altroz', 0, 'Traction control')).toBe('Yes')
    for (const c of CARS) for (const f of [...factsOf(c, 0), ...drivingOf(c, 0)]) expect(FACT_HELP[f.help].what, f.name).toBeTruthy()
  })
  it('matches the Swift ZXi spec page', () => {
    expect(fact('swift', 'ZXi', 'Power')).toBe('81.58 hp')
    expect(fact('swift', 'ZXi', 'Mileage, company claim')).toBe('26.25 km/l')
    expect(fact('dzire', 'ZXi', 'Mileage, company claim')).toBe('26.13 km/l')
    expect(fact('swift', 'ZXi', 'Mileage, tested in city')).toBe('12.7 km/l')
    expect(fact('swift', 'ZXi', 'Boot space')).toBe('265 litres')
    expect(fact('swift', 'ZXi', 'Tyre size')).toBe('185/65 R15')
    expect(has('swift', 'ZXi', 'hill')).toBe('yes')
    expect(has('swift', 'ZXi', 'farm')).toBe('no')
    expect(has('swift', 'VXi', 'hseat')).toBe('no')
    expect(has('swift', 'VXi', 'leather')).toBe('no')
    expect(has('creta', 'EX (O)', 'leather')).toBe('no')
    expect(has('creta', 'King', 'leather')).toBe('yes')
    // Sources disagreed on these two, and a third one settled them.
    expect(has('xuv', 'AX5', 'leather')).toBe('no')
    expect(has('urban-cruiser-hyryder', 'Petrol V Hybrid', 'leather')).toBe('yes')
  })
  it('shows range for electric cars and km/kg for CNG', () => {
    expect(fact('comet', 'Excite', 'Range, company claim')).toBe('230 km')
    expect(fact('swift', 'ZXi CNG', 'Mileage, company claim')).toBe('35.34 km/kg')
  })
  it('has sizes that make sense', () => {
    for (const c of CARS) {
      const s = SPECS[c.id]!
      const flat = (v: unknown) => [v].flat().filter((x): x is number => typeof x === 'number')
      for (const l of flat(s.length)) for (const w of flat(s.wheelbase)) expect(l - w, c.name).toBeGreaterThan(900)
      if (c.segment === 'compact') for (const l of flat(s.length)) expect(l, c.name).toBeLessThan(4000)
      for (const a of flat(s.clearance)) expect(a, c.name).toBeLessThan(250)
    }
  })
})
