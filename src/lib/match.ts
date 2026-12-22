import { FEATURES, type FeatureId } from '../data/features'
import { priceOf } from './pricing'
import type { Availability, Car, Importance, Preferences } from './types'

export type AppFeature = (typeof FEATURES)[number]

/**
 * Colour steps for a score, best first. `from` is the lowest share of features, in percent.
 * A share works for any number of features, so 2 of 3 and 10 of 15 get the same colour. Price plays no part.
 */
export const LEVELS = [
  { id: 'green', from: 80, verdict: 'Yes, it fits you' },
  { id: 'yellow', from: 60, verdict: 'Mostly fits you' },
  { id: 'orange', from: 40, verdict: 'Only a partial fit' },
  { id: 'red', from: 0, verdict: 'Not the one for you' },
] as const

const LETTER: Record<string, Availability> = { y: 'yes', n: 'no', '?': 'unknown' }

export const availability = (car: Car, variant: number, id: FeatureId): Availability =>
  LETTER[car.features[id][variant] ?? '?'] ?? 'unknown'

export const importanceOf = (f: AppFeature, prefs: Preferences): Importance => prefs.importance[f.id] ?? f.importance

/** Features to show: the ticked ones, or all of them when nothing is ticked. */
export const visibleFeatures = (prefs: Preferences): AppFeature[] =>
  prefs.ticked.length ? FEATURES.filter((f) => prefs.ticked.includes(f.id)) : [...FEATURES]

/** Features the score counts: everything ticked, or all important ones when nothing is ticked. */
export function scoredFeatures(prefs: Preferences): AppFeature[] {
  const shown = visibleFeatures(prefs)
  if (prefs.ticked.length) return shown
  const important = shown.filter((f) => importanceOf(f, prefs) === 'important')
  return important.length ? important : shown
}

export interface Score {
  has: number
  of: number
  unknown: number
}

export function scoreOf(car: Car, variant: number, prefs: Preferences): Score {
  const list = scoredFeatures(prefs).map((f) => availability(car, variant, f.id))
  return { has: list.filter((a) => a === 'yes').length, of: list.length, unknown: list.filter((a) => a === 'unknown').length }
}

export interface Changes {
  added: AppFeature[]
  removed: AppFeature[]
  /** The source did not confirm this feature for one of the two variants, so it is not called added or removed. */
  unsure: AppFeature[]
}

const ORDER: Importance[] = ['important', 'good', 'not']

/** What you gain and lose when you go from one variant to another, most important features first. */
export function changesBetween(car: Car, from: number, to: number, prefs: Preferences): Changes {
  const changes: Changes = { added: [], removed: [], unsure: [] }
  const list = visibleFeatures(prefs).sort((a, b) => ORDER.indexOf(importanceOf(a, prefs)) - ORDER.indexOf(importanceOf(b, prefs)))
  for (const f of list) {
    const [before, after] = [availability(car, from, f.id), availability(car, to, f.id)]
    if (before === after) continue
    if (before === 'unknown' || after === 'unknown') changes.unsure.push(f)
    else changes[after === 'yes' ? 'added' : 'removed'].push(f)
  }
  return changes
}

export const onRoad = (car: Car, variant: number, prefs: Preferences) => priceOf(car, car.variants[variant]!, prefs).onRoad

export const levelOf = (s: Score) => LEVELS.find((l) => s.has * 100 >= l.from * s.of)!

/** Highest score within budget, cheapest first on a tie. Cheapest variant when none fits the budget. */
export function bestVariant(car: Car, prefs: Preferences): number {
  const all = car.variants.map((_, i) => i)
  const price = (i: number) => onRoad(car, i, prefs)
  const has = (i: number) => scoreOf(car, i, prefs).has
  const affordable = all.filter((i) => price(i) <= prefs.budget)
  if (!affordable.length) return all.reduce((a, b) => (price(b) < price(a) ? b : a))
  return affordable.reduce((a, b) => (has(b) > has(a) || (has(b) === has(a) && price(b) < price(a)) ? b : a))
}
