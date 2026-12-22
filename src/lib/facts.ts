import { SPECS } from '../data/specs'
import type { Car, CarData, PerVariant } from './types'

const pick = <T,>(value: PerVariant<T>, variant: number): T | null => (Array.isArray(value) ? (value[variant] ?? null) : value)

/** Joins the extra yes/no features from the spec pages to a car. */
export const withSpecs = (car: CarData): Car => ({ ...car, features: { ...car.features, ...SPECS[car.id]!.marks } })

export interface Fact {
  name: string
  /** null when the source does not say. */
  value: string | null
  missing?: string
}

export function factsOf(car: Car, variant: number): Fact[] {
  const s = SPECS[car.id]!
  const cng = car.variants[variant]!.engine.includes('CNG')
  const unit = car.electric ? 'km' : cng ? 'km/kg' : 'km/l'
  const distance = car.electric ? 'Range' : 'Mileage'
  const show = <T extends number | string>(value: PerVariant<T>, after = '') => {
    const v = pick(value, variant)
    return v === null ? null : `${typeof v === 'number' ? v.toLocaleString('en-IN') : v}${after}`
  }
  const screen = pick(s.screen, variant)
  return [
    { name: cng ? 'Power on CNG' : 'Power', value: show(s.power, ' hp') },
    { name: cng ? 'Torque on CNG' : 'Torque', value: show(s.torque, ' Nm') },
    { name: `${distance}, company claim`, value: show(s.claimed, ` ${unit}`) },
    { name: `${distance}, tested in city`, value: show(s.city, ` ${unit}`), missing: 'No test found' },
    { name: `${distance}, tested on highway`, value: show(s.highway, ` ${unit}`), missing: 'No test found' },
    { name: 'Boot space', value: show(s.boot, ' litres') },
    { name: 'Ground clearance', value: show(s.clearance, ' mm') },
    { name: 'Length', value: show(s.length, ' mm') },
    { name: 'Width', value: show(s.width, ' mm') },
    { name: 'Wheelbase', value: show(s.wheelbase, ' mm') },
    { name: 'Tyre size', value: show(s.tyre) },
    { name: 'Touchscreen size', value: screen === 0 ? 'No touchscreen' : show(s.screen, ' inch') },
  ]
}
