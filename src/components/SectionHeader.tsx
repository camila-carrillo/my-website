import type { ReactNode } from 'react'
import styles from './styles/SectionHeader.module.css'

type SectionHeaderProps = {
  id: string       // id for the <h2>, so the <section> can use aria-labelledby
  number: string   // decorative section number, e.g. "02"
  title: string    // shown in uppercase by CSS
  meta?: ReactNode // optional note at the right, e.g. "4 modules loaded"
}

// "02 SKILLS ———————— 4 modules loaded"
function SectionHeader({ id, number, title, meta }: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      <span className={styles.number} aria-hidden="true">{number}</span>
      <h2 id={id} className={styles.title}>{title}</h2>
      <span className={styles.rule} aria-hidden="true" />
      {meta && <p className={styles.meta}>{meta}</p>}
    </header>
  )
}

export default SectionHeader
