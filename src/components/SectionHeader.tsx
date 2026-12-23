import type { ReactNode } from 'react'
import styles from './styles/SectionHeader.module.css'

type SectionHeaderProps = {
  title: string     // the heading text (CSS shows it in uppercase)
  headingId: string // id for the <h2>, so the <section> can use aria-labelledby
  meta?: ReactNode  // optional small note at the right, e.g. "26 things i work with"
}

// [● SKILLS] - - - - - - - - - - - 26 things i work with
function SectionHeader({ title, headingId, meta }: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      <h2 id={headingId} className={styles.tab}>
        {title}
      </h2>
      <span className={styles.line} aria-hidden="true" />
      {meta && <p className={styles.meta}>{meta}</p>}
    </header>
  )
}

export default SectionHeader
