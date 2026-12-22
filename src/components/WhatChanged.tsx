import type { AppFeature, Changes } from '../lib/match'
import { rupees } from '../lib/pricing'
import { Mark } from './Mark'

interface Props {
  from: string
  to: string
  changes: Changes
  priceChange: number
}

const plural = (n: number) => (n === 1 ? '1 feature' : `${n} features`)

function List({ title, value, items }: { title: string; value: 'yes' | 'no'; items: AppFeature[] }) {
  if (!items.length) return null
  return (
    <div className="change-row">
      <strong>{title} {items.length}</strong>
      <ul>
        {items.map((f) => <li key={f.id}><Mark value={value} />{f.name}</li>)}
      </ul>
    </div>
  )
}

/** Says what the picked variant adds and removes, next to the variant buttons, so nobody has to scroll to find out. */
export function WhatChanged({ from, to, changes, priceChange }: Props) {
  const { added, removed, unsure } = changes
  const price = priceChange === 0 ? 'costs the same as' : `costs ${rupees(Math.abs(priceChange))} ${priceChange > 0 ? 'more' : 'less'} than`
  return (
    <div className="changes">
      <p><strong>{to}</strong> {price} {from}.{!added.length && !removed.length && ' No confirmed feature changes.'}</p>
      <List title="Adds" value="yes" items={added} />
      <List title="Removes" value="no" items={removed} />
      {unsure.length > 0 && <p className="changes-unsure">{plural(unsure.length)} cannot be compared, because the source did not confirm {unsure.length === 1 ? 'it' : 'them'}.</p>}
    </div>
  )
}
