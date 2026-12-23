import type { ReactNode } from 'react'
import { LAST_UPDATED } from '../data/site'
import styles from './styles/Ticker.module.css'

// What scrolls by. Written in normal case; CSS shows it in lowercase.
const ITEMS: ReactNode[] = [
  'Currently: Software Developer @ Code4Community',
  'Based in: Boston, MA',
  <>Last update: <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time></>,
  'This site is under construction',
]

// How many copies of the items sit side by side in the track.
// One copy is about 1000px wide. The animation moves the track left by
// one copy, so the other COPIES - 1 must fill the widest screen we
// expect: 4 × ~1000px covers screens up to about 4000px wide.
// If you change this, change the -20% in Ticker.module.css to -(100 / COPIES)%.
const COPIES = 5

// One full copy of the items, each followed by a "///" separator.
// `hidden` hides a copy from screen readers (used for the repeats).
function ItemList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={styles.list} aria-hidden={hidden || undefined}>
      {ITEMS.map((item, index) => (
        <li key={index} className={styles.item}>
          {item}
          <span className={styles.separator} aria-hidden="true">///</span>
        </li>
      ))}
    </ul>
  )
}

function Ticker() {
  return (
    // tabIndex={0} lets keyboard users (and a tap on phones) focus the
    // ticker, which pauses it. The label names it for screen readers.
    <section className={styles.ticker} aria-label="Site status" tabIndex={0}>
      <div className={styles.track}>
        {/* Only the first copy is read aloud; the repeats are for looks. */}
        {Array.from({ length: COPIES }, (_, index) => (
          <ItemList key={index} hidden={index > 0} />
        ))}
      </div>
    </section>
  )
}

export default Ticker
