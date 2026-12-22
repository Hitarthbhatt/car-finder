/**
 * Crash test stars out of 5, read on 22 December 2026.
 * Bharat NCAP: bncap.in/vehicle-safety-ratings. Global NCAP: globalncap.org and Autocar India's list of its results.
 * A car that is missing here has no published test, or the test was of an older, different car.
 */
export interface Safety {
  adult: number
  child: number
  by: 'Bharat NCAP' | 'Global NCAP'
  year: number
  /** The test did not cover variants whose name or engine has this word. */
  notCovered?: 'CNG' | 'hybrid' | '7 Seat'
  note?: string
}

const TWO_AIRBAGS = 'The tested car had only 2 airbags, under easier rules than today.'

export const SAFETY: Partial<Record<string, Safety>> = {
  aircross: { adult: 5, child: 4, by: 'Bharat NCAP', year: 2025, notCovered: '7 Seat' },
  altroz: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025 },
  amaze: { adult: 5, child: 4, by: 'Bharat NCAP', year: 2025 },
  baleno: { adult: 4, child: 3, by: 'Bharat NCAP', year: 2025, notCovered: 'CNG' },
  basalt: { adult: 4, child: 4, by: 'Bharat NCAP', year: 2024 },
  brezza: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026, notCovered: 'CNG' },
  creta: { adult: 3, child: 3, by: 'Global NCAP', year: 2022, note: TWO_AIRBAGS },
  curvv: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024 },
  'curvv-ev': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024 },
  duster: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026, notCovered: 'hybrid' },
  dzire: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025, notCovered: 'CNG' },
  'e-vitara': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025 },
  ec3: { adult: 0, child: 1, by: 'Global NCAP', year: 2024 },
  ertiga: { adult: 3, child: 3, by: 'Global NCAP', year: 2019, note: TWO_AIRBAGS },
  harrier: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2023 },
  i20: { adult: 3, child: 3, by: 'Global NCAP', year: 2022, note: TWO_AIRBAGS },
  'innova-hycross': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025 },
  kushaq: { adult: 5, child: 5, by: 'Global NCAP', year: 2022 },
  kylaq: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025 },
  magnite: { adult: 5, child: 3, by: 'Global NCAP', year: 2025 },
  nexon: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024, notCovered: 'CNG' },
  'nexon-ev': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024 },
  nios: { adult: 2, child: 2, by: 'Global NCAP', year: 2020, note: TWO_AIRBAGS },
  punch: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  'punch-ev': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  safari: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2023 },
  'scorpio-n': { adult: 5, child: 3, by: 'Global NCAP', year: 2022 },
  seltos: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  sierra: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  'sierra-ev': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  slavia: { adult: 5, child: 5, by: 'Global NCAP', year: 2023 },
  syros: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025 },
  taigun: { adult: 5, child: 5, by: 'Global NCAP', year: 2022 },
  tekton: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  'thar-og': { adult: 4, child: 4, by: 'Global NCAP', year: 2020, note: TWO_AIRBAGS },
  'thar-roxx': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024 },
  tiago: { adult: 4, child: 3, by: 'Global NCAP', year: 2020, note: TWO_AIRBAGS },
  'tigor-ev': { adult: 4, child: 4, by: 'Global NCAP', year: 2021, note: TWO_AIRBAGS },
  triber: { adult: 4, child: 3, by: 'Global NCAP', year: 2021, note: TWO_AIRBAGS },
  venue: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  verna: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  vf6: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  victoris: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2025, notCovered: 'CNG' },
  virtus: { adult: 5, child: 5, by: 'Global NCAP', year: 2023 },
  'wagon-r': { adult: 1, child: 0, by: 'Global NCAP', year: 2023, note: 'Tested before the car got 6 airbags.' },
  xuv: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024 },
  'xuv-7xo': { adult: 5, child: 5, by: 'Bharat NCAP', year: 2026 },
  xuv400: { adult: 5, child: 5, by: 'Bharat NCAP', year: 2024 },
}
