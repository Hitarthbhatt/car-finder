import { FEATURES, type FeatureId } from '../data/features'
import { priceOf } from './pricing'
import type { Availability, Car, Importance, Preferences } from './types'

export type AppFeature = (typeof FEATURES)[number]
export type Fit = 'good' | 'half' | 'over'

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

export const onRoad = (car: Car, variant: number, prefs: Preferences) => priceOf(car, car.variants[variant]!, prefs).onRoad

export function fitOf(car: Car, variant: number, prefs: Preferences): Fit {
  if (onRoad(car, variant, prefs) > prefs.budget) return 'over'
  const s = scoreOf(car, variant, prefs)
  return s.has / s.of >= 0.75 ? 'good' : 'half'
}

/** Highest score within budget, cheapest first on a tie. Cheapest variant when none fits the budget. */
export function bestVariant(car: Car, prefs: Preferences): number {
  const all = car.variants.map((_, i) => i)
  const price = (i: number) => onRoad(car, i, prefs)
  const has = (i: number) => scoreOf(car, i, prefs).has
  const affordable = all.filter((i) => price(i) <= prefs.budget)
  if (!affordable.length) return all.reduce((a, b) => (price(b) < price(a) ? b : a))
  return affordable.reduce((a, b) => (has(b) > has(a) || (has(b) === has(a) && price(b) < price(a)) ? b : a))
}
