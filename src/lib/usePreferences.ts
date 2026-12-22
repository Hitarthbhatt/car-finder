import { useEffect, useState } from 'react'
import { FEATURES } from '../data/features'
import { STATES } from './pricing'
import type { Preferences } from './types'

const KEY = 'car-finder:preferences'
/** Raise this when the starting groups in data/features.ts change, so groups saved before that do not hide them. */
export const GROUPS_VERSION = 2
export const DEFAULTS: Preferences = { importance: {}, ticked: [], budget: 18, state: 'Delhi', bhNumber: false }

/** Reads saved choices and drops anything this version no longer knows. */
export function readPreferences(raw: string | null): Preferences {
  try {
    const saved = JSON.parse(raw ?? '{}') as (Partial<Preferences> & { groups?: number }) | null
    const ids = new Set<string>(FEATURES.map((f) => f.id))
    const levels = ['important', 'good', 'not']
    const budget = Number(saved?.budget)
    return {
      importance: Object.fromEntries(Object.entries((saved?.groups === GROUPS_VERSION && saved.importance) || {}).filter(([id, v]) => ids.has(id) && levels.includes(v as string))),
      ticked: Array.isArray(saved?.ticked) ? saved.ticked.filter((id) => ids.has(id)) : [],
      budget: budget >= 8 && budget <= 26 ? budget : DEFAULTS.budget,
      state: STATES.includes(saved?.state ?? '') ? saved!.state! : DEFAULTS.state,
      bhNumber: saved?.bhNumber === true,
    }
  } catch {
    return DEFAULTS
  }
}

export function usePreferences() {
  const [prefs, setPrefs] = useState(() => {
    try {
      return readPreferences(localStorage.getItem(KEY))
    } catch {
      return DEFAULTS
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...prefs, groups: GROUPS_VERSION }))
    } catch {
      // Private browsing can block storage. The app still works, it only forgets choices.
    }
  }, [prefs])
  return [prefs, (change: Partial<Preferences>) => setPrefs((p) => ({ ...p, ...change }))] as const
}
