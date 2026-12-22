import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.name}>
        hello,<br />
        my name is<br />
        <span className={styles.highlight}>camila carrillo.</span>
        </h1>
        <p className={styles.bio}>i like playing crosswords, working out, and listening to music</p>
        <ul className={styles.details}>
          <li>based in: boston, ma</li>
          <li>currently: software developer on fenway health</li>
        </ul>
      </div>

      <img
        src="/camila1.svg"
        alt="Illustration of Camila"
        className={styles.graphic}
      />
    </section>
  )
}

export default Hero
