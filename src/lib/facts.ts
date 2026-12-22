import { DRIVING } from '../data/driving'
import type { FactId } from '../data/factHelp'
import { SPECS } from '../data/specs'
import type { Car, CarData, PerVariant } from './types'

const pick = <T,>(value: PerVariant<T>, variant: number): T | null => (Array.isArray(value) ? (value[variant] ?? null) : value)

/** Joins the extra yes/no features from the spec pages to a car. */
export const withSpecs = (car: CarData): Car => ({ ...car, features: { ...car.features, ...SPECS[car.id]!.marks } })

export interface Fact {
  help: FactId
  name: string
  /** null when the source does not say. */
  value: string | null
  missing?: string
  /** Smaller text under the value. */
  detail?: string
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
  const ev = car.electric
  const d = DRIVING[car.id]!
  const hybrid = car.variants[variant]!.engine.includes('hybrid')
  const rpm = (value: PerVariant<string>, missing = 'RPM not confirmed') => {
    if (ev) return undefined
    const v = pick(value, variant)
    return v ? `at ${v.split('-').map((n) => Number(n).toLocaleString('en-IN')).join(' to ')} rpm` : missing
  }
  return [
    { help: ev ? 'powerElectric' : 'power', name: cng ? 'Power on CNG' : 'Power', value: show(s.power, ' hp'), detail: rpm(d.powerRpm, hybrid ? 'engine and motor together' : undefined) },
    { help: ev ? 'torqueElectric' : 'torque', name: cng ? 'Torque on CNG' : 'Torque', value: show(s.torque, ' Nm'), detail: rpm(d.torqueRpm) },
    { help: ev ? 'claimedRange' : 'claimed', name: `${distance}, company claim`, value: show(s.claimed, ` ${unit}`) },
    { help: 'city', name: `${distance}, tested in city`, value: show(s.city, ` ${unit}`), missing: 'No test found' },
    { help: 'highway', name: `${distance}, tested on highway`, value: show(s.highway, ` ${unit}`), missing: 'No test found' },
    { help: 'boot', name: 'Boot space', value: show(s.boot, ' litres') },
    { help: 'clearance', name: 'Ground clearance', value: show(s.clearance, ' mm') },
    { help: 'length', name: 'Length', value: show(s.length, ' mm') },
    { help: 'width', name: 'Width', value: show(s.width, ' mm') },
    { help: 'wheelbase', name: 'Wheelbase', value: show(s.wheelbase, ' mm') },
    { help: 'tyre', name: 'Tyre size', value: show(s.tyre) },
    { help: 'screen', name: 'Touchscreen size', value: screen === 0 ? 'No touchscreen' : show(s.screen, ' inch') },
  ]
}

const WHEELS = { front: 'Front wheels', rear: 'Rear wheels', all: 'All four wheels' }
const BRAKES = { disc: 'Disc', drum: 'Drum' }
const SUSPENSION = { beam: 'Torsion beam', independent: 'Independent', rigid: 'Solid axle', multi: 'Multi-link' }
const YES_NO: Record<string, string> = { y: 'Yes', n: 'No' }

/** How the car moves, grips, stops and turns. */
export function drivingOf(car: Car, variant: number): Fact[] {
  const d = DRIVING[car.id]!
  const say = <K extends string>(value: PerVariant<K>, words: Record<K, string>) => {
    const v = pick(value, variant)
    return v === null ? null : words[v]
  }
  const turning = pick(d.turning, variant)
  return [
    { help: 'wheels', name: 'Wheel drive', value: say(d.wheels, WHEELS) },
    { help: 'traction', name: 'Traction control', value: YES_NO[d.traction[variant]!] ?? null },
    { help: 'frontBrakes', name: 'Front brakes', value: say(d.frontBrakes, BRAKES) },
    { help: 'rearBrakes', name: 'Rear brakes', value: say(d.rearBrakes, BRAKES) },
    { help: 'turning', name: 'Turning radius', value: turning === null ? null : `${turning} m` },
    { help: 'suspension', name: 'Rear suspension', value: say(d.suspension, SUSPENSION) },
  ]
}
