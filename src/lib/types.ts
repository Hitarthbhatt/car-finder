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
  versions: string
  officialUrl: string
  photos: Photo[]
  variants: Variant[]
  features: Record<FeatureId, string>
}

export interface Preferences {
  importance: Partial<Record<FeatureId, Importance>>
  /** Features the person ticked. Empty means "show everything". */
  ticked: FeatureId[]
  budget: number
  state: string
  bhNumber: boolean
}
