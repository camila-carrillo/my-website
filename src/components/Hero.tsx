import styles from './styles/Hero.module.css'

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.name}>
        Hola,<br />
        me llamo<br />
        <span className={styles.highlight}>Camila Carrillo.</span>
        </h1>
        <p className={styles.bio}>I'm passionate about building tools that help real people.</p>
        <ul className={styles.details}>
          <li>Based in: Boston, MA</li>
          <li>Currently: Software Developer @ Code4Community</li>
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

export default Hero;
