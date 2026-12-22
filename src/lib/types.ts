import type { FeatureId } from '../data/features'

export type Importance = 'important' | 'good' | 'not'
export type Availability = 'yes' | 'no' | 'unknown'
export type Segment = 'hatchback' | 'compact' | 'midsize' | 'large' | 'sedan' | 'family'

export interface Feature {
  id: string
  name: string
  group: string
  importance: Importance
  why: string
}

interface PhotoBase {
  label: string
  by: string
  note?: string
  /** Show the whole picture, when filling the frame would cut off the car. */
  whole?: boolean
  /** A related car, shown because no photo of this one exists. */
  similar?: boolean
}

/** A free photo. It loads from Wikimedia Commons; no copy is kept in this project. */
export interface FreePhoto extends PhotoBase {
  /** File name on Wikimedia Commons. */
  file: string
  licence: string
  width: number
}

/** The car company's own picture, loaded live from its website. It belongs to the company and may be moved or removed. */
export interface CompanyPhoto extends PhotoBase {
  url: string
}

export type Photo = FreePhoto | CompanyPhoto

export interface Variant {
  name: string
  exShowroom: number
  engine: string
}

export interface Car {
  id: string
  brand: string
  name: string
  segment: Segment
  /** Electric cars pay less road tax. Leave it out for petrol, hybrid and CNG. */
  electric?: boolean
  gstPercent: number
  priceSource: string
  officialUrl: string
  photos: Photo[]
  variants: Variant[]
  features: Record<FeatureId, string>
}

/** Features kept in data/specs.ts, apart from the car lists. */
export type SpecFeatureId = 'hill' | 'descent' | 'psen' | 'farm' | 'hseat' | 'leather'
/** A car as typed in the car lists, before the spec page data is joined. */
export type CarData = Omit<Car, 'features'> & { features: Record<Exclude<FeatureId, SpecFeatureId>, string> }

/** One value for the whole car, or one per variant. */
export type PerVariant<T> = T | null | (T | null)[]

export interface CarSpecs {
  marks: Record<SpecFeatureId, string>
  power: PerVariant<number>
  torque: PerVariant<number>
  claimed: PerVariant<number>
  city: PerVariant<number>
  highway: PerVariant<number>
  boot: PerVariant<number>
  clearance: PerVariant<number>
  length: PerVariant<number>
  width: PerVariant<number>
  wheelbase: PerVariant<number>
  tyre: PerVariant<string>
  /** 0 means no touchscreen. */
  screen: PerVariant<number>
}

export interface CarDriving {
  /** Engine speed at full power, such as "6000" or "5000-5500". null for electric cars and for the joint power of a hybrid. */
  powerRpm: PerVariant<string>
  torqueRpm: PerVariant<string>
  /** Which wheels push the car. */
  wheels: PerVariant<'front' | 'rear' | 'all'>
  frontBrakes: PerVariant<'disc' | 'drum'>
  rearBrakes: PerVariant<'disc' | 'drum'>
  /** Metres. */
  turning: PerVariant<number>
  /** At the back wheels. */
  suspension: PerVariant<'beam' | 'independent' | 'rigid' | 'multi'>
  /** One mark per variant: y, n or ?. */
  traction: string
}

export interface Preferences {
  importance: Partial<Record<FeatureId, Importance>>
  /** Features the person ticked. Empty means "show everything". */
  ticked: FeatureId[]
  budget: number
  state: string
  bhNumber: boolean
}
