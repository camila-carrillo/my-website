import SectionHeader from './SectionHeader'
import { SKILL_CATEGORIES, SKILL_COUNT } from '../data/skills'
import styles from './styles/Skills.module.css'

// 0 -> "01", 1 -> "02", ...
const boxNumber = (index: number) => String(index + 1).padStart(2, '0')

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className={styles.skills}>
      <SectionHeader
        headingId="skills-title"
        title="Skills"
        meta={`${SKILL_COUNT} things i work with`}
      />

      <div className={styles.grid}>
        {SKILL_CATEGORIES.map((category, index) => (
          <div key={category.name} className={styles.box}>
            <div className={styles.body}>
              {/* Decorative number + lime dot */}
              <p className={styles.number} aria-hidden="true">
                {boxNumber(index)}
              </p>
              <h3 className={styles.title}>{category.name}</h3>
              <ul className={styles.list}>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <p className={styles.count}>{category.skills.length} items</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
