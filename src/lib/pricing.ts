import type { Car, Variant } from './types'

/** [price up to, percent]. Petrol cars, private owner. Prices in lakh rupees. */
type Slabs = readonly (readonly [number, number])[]

export const STATE_TAX: Record<string, Slabs> = {
  Delhi: [[6, 4], [10, 7], [Infinity, 10]],
  Gujarat: [[Infinity, 6]],
  Haryana: [[6, 5], [20, 8], [Infinity, 10]],
  // 13, 14, 17 and 18 percent, plus an 11% cess on the tax itself.
  Karnataka: [[5, 14.43], [10, 15.54], [20, 18.87], [Infinity, 19.98]],
  Maharashtra: [[10, 11], [20, 12], [Infinity, 13]],
  // Rajasthan charges by engine size, see rajasthanTax.
  Rajasthan: [[Infinity, 10]],
  Telangana: [[5, 13], [10, 14], [20, 18], [50, 20], [Infinity, 21]],
  'Uttar Pradesh': [[10, 9], [Infinity, 11]],
}
export const STATES = Object.keys(STATE_TAX)

/** Percent for electric cars up to 20 lakh, from Autocar India city prices, Dec 2026. States not listed charge nothing. */
const ELECTRIC_TAX: Record<string, number> = { Gujarat: 1, Karnataka: 8.88 }

/** One-time road safety cess in lakh, since March 2026. */
const ROAD_SAFETY_CESS: Record<string, number> = { Telangana: 0.05 }

const BH_TAX: Slabs = [[10, 8], [20, 10], [Infinity, 12]]
/** Electric cars pay 2 points less for a BH number. */
const BH_ELECTRIC_DISCOUNT = 0.02

/** Estimates, not quotes. */
const INSURANCE_RATE = 0.042
const OTHER_FEES = 0.15

const rate = (slabs: Slabs, price: number) => slabs.find(([upTo]) => price <= upTo)![1] / 100
const round2 = (n: number) => Math.round(n * 100) / 100
const beforeGst = (car: Car, v: Variant) => v.exShowroom / (1 + car.gstPercent / 100)

/**
 * Rajasthan: 9% up to 1200 cc and 10% above, then a 12.5% surcharge on that tax, plus 2,500 rupees green tax.
 * Matches CarDekho's Jaipur prices to the rupee, Dec 2026. Some CarWale pages leave the surcharge out.
 */
function rajasthanTax(v: Variant): number {
  const percent = parseFloat(v.engine) <= 1.2 ? 9 : 10
  return ((v.exShowroom * percent) / 100) * 1.125 + 0.025
}

export function stateTax(car: Car, v: Variant, state: string): number {
  // Gujarat charges on the price before GST.
  const base = state === 'Gujarat' ? beforeGst(car, v) : v.exShowroom
  if (car.electric) return (base * (ELECTRIC_TAX[state] ?? 0)) / 100
  if (state === 'Rajasthan') return rajasthanTax(v)
  return base * rate(STATE_TAX[state] ?? STATE_TAX.Delhi!, v.exShowroom) + (ROAD_SAFETY_CESS[state] ?? 0)
}

/** BH tax for 2 years: price before GST x slab x 1.25, spread over 15 years. */
export function bhTax(car: Car, v: Variant): number {
  const base = beforeGst(car, v)
  const percent = rate(BH_TAX, base) - (car.electric ? BH_ELECTRIC_DISCOUNT : 0)
  return ((base * percent * 1.25) / 15) * 2
}

export interface Price {
  exShowroom: number
  tax: number
  insurance: number
  other: number
  onRoad: number
}

export function priceOf(car: Car, v: Variant, where: { state: string; bhNumber: boolean }): Price {
  const tax = where.bhNumber ? bhTax(car, v) : stateTax(car, v, where.state)
  const insurance = v.exShowroom * INSURANCE_RATE
  return { exShowroom: v.exShowroom, tax, insurance, other: OTHER_FEES, onRoad: round2(v.exShowroom + tax + insurance + OTHER_FEES) }
}

/** 14.49 -> "₹14.49 L", 0.609 -> "₹60,900" */
export function rupees(lakh: number): string {
  return lakh < 1 ? '₹' + (Math.round(lakh * 1000) * 100).toLocaleString('en-IN') : `₹${lakh.toFixed(2)} L`
}
