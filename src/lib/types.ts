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

export interface Photo {
  label: string
  /** File name on Wikimedia Commons. The photo loads from there; no copy is kept in this project. */
  file: string
  by: string
  licence: string
  width: number
  note?: string
  /** A related car, shown because no free photo of this one exists. */
  similar?: boolean
}

/** A YouTube video of the current car. It plays from YouTube; no copy is kept in this project. */
export interface Video {
  id: string
  by: string
}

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
  /** Used when no free photo of the current shape exists. */
  video?: Video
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

export interface Preferences {
  importance: Partial<Record<FeatureId, Importance>>
  /** Features the person ticked. Empty means "show everything". */
  ticked: FeatureId[]
  budget: number
  state: string
  bhNumber: boolean
}
