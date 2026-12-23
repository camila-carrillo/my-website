import styles from './styles/Hero.module.css'

function Hero() {
  return (
    // Full-width outer section: it clips the lime blob that pokes out
    // past the right edge. The inner div keeps the content centered.
    <section id="home" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.inner}>
        {/* Left column: who I am */}
        <div className={styles.intro}>
          <p className={styles.label}>computer science @ northeastern · boston, ma</p>

          <h1 id="hero-title" className={styles.title}>
            Hello, my name is <span className={styles.name}>Camila</span>.
          </h1>

          <p className={styles.bio}>
            I'm passionate about building tools that help real people.
          </p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.button}>
              see my work <span aria-hidden="true">»</span>
            </a>
            <a href="#contact" className={styles.textLink}>
              or say hi
            </a>
          </div>
        </div>

        {/* Right column: lime blob with dots, and the portrait in front */}
        <div className={styles.visual}>
          <div className={styles.blob} aria-hidden="true">
            <div className={styles.dots} />
          </div>
          <div className={styles.portrait}>
            <img src="/camila1.svg" alt="Cartoon portrait of Camila" className={styles.portraitImg} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
