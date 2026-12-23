import { Fragment } from 'react'
import styles from './styles/Hero.module.css'

type Detail = {
  term: string
  value: string
}

// Rows of the "informations" panel. Add a row here to add it to the panel.
const DETAILS: Detail[] = [
  { term: 'based in', value: 'Boston, MA' },
  { term: 'currently', value: 'Software Developer @ Code4Community' },
]

function Hero() {
  return (
    <section id="home" aria-labelledby="hero-name" className={styles.hero}>
      {/* Left column: who I am */}
      <div className={styles.intro}>
        <p className={styles.prompt}>
          <span className={styles.accent} aria-hidden="true">&gt;</span> whoami
        </p>

        <h1 id="hero-name" className={styles.name}>
          Camila<br />
          Carrillo<span className={`${styles.accent} ${styles.cursor}`} aria-hidden="true">_</span>
        </h1>

        <p className={styles.bio}>
          I'm passionate about building tools that help real people.
        </p>

        <div className="bevel bevel-shadow">
          <div className="titlebar">
            <span className={styles.titlebarSquare} aria-hidden="true" />
            <h2>informations</h2>
          </div>
          <dl className={styles.details}>
            {DETAILS.map((detail) => (
              <Fragment key={detail.term}>
                <dt>{detail.term}</dt>
                <dd>{detail.value}</dd>
              </Fragment>
            ))}
          </dl>
        </div>

        <div className={styles.actions}>
          <a href="#projects" className={`${styles.button} ${styles.buttonDark}`}>
            View projects <span aria-hidden="true">&gt;</span>
          </a>
          <a href="#contact" className={`bevel ${styles.button}`}>
            Contact
          </a>
        </div>
      </div>

      {/* Right column: the logo in a "window" */}
      <div className={`bevel bevel-shadow ${styles.window}`}>
        {/* Decorative title bar: hidden from screen readers. */}
        <div className={`titlebar ${styles.windowBar}`} aria-hidden="true">
          <span>camila.svg</span>
          <span className={styles.windowButtons}>
            <span />
            <span />
            <span />
          </span>
        </div>
        <div className={styles.canvas}>
          <img src="/camila1.svg" alt="Cartoon portrait of Camila" className={styles.graphic} />
        </div>
      </div>
    </section>
  )
}

export default Hero
