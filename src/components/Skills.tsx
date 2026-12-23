import SectionHeader from './SectionHeader'
import Tag from './Tag'
import { SKILL_CATEGORIES, SKILL_COUNT } from '../data/skills'
import { LAST_UPDATED } from '../data/site'
import styles from './styles/Skills.module.css'

const CATEGORY_COUNT = SKILL_CATEGORIES.length

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className={styles.skills}>
      <SectionHeader
        id="skills-title"
        number="02"
        title="Skills"
        meta={`${CATEGORY_COUNT} modules loaded`}
      />

      <div className={styles.grid}>
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.name} className={`bevel bevel-shadow ${styles.window}`}>
            <div className={`titlebar ${styles.windowBar}`}>
              <span className="titlebar-square" aria-hidden="true" />
              {/* Screen readers hear "Languages"; the screen shows "languages.exe". */}
              <h3 className={styles.windowTitle}>
                <span className="visually-hidden">{category.name}</span>
                <span aria-hidden="true">{category.file}</span>
              </h3>
              <span className="window-buttons" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>

            <ul className={styles.tags}>
              {category.skills.map((skill) => (
                <li key={skill}>
                  <Tag label={skill} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <footer className={styles.footer}>
        <p>
          {CATEGORY_COUNT} modules · {SKILL_COUNT} skills
        </p>
        <p>
          last updated <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time>
        </p>
      </footer>
    </section>
  )
}

export default Skills
