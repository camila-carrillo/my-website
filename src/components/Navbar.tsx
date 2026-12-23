import { useEffect, useState } from 'react'
import styles from './styles/Navbar.module.css'

type NavLink = {
  id: string    // the id of the section the link points to
  label: string // the text shown (CSS makes it uppercase)
}

const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  // Which section is on screen right now. Starts at the top of the page.
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    // Find the sections on the page. A link whose section doesn't exist
    // yet (like #contact) is skipped.
    const sections = NAV_LINKS
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null)

    // Work out which section is "current" from where everything is now.
    const update = () => {
      // An imaginary line 40% of the way down the screen. The current
      // section is the last one whose top has scrolled above that line.
      const line = window.innerHeight * 0.4

      // Sections near the end of the page can never scroll up to that
      // line, because the page runs out first. So once we're at the very
      // bottom, the current section is the last one that's on screen.
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

      let current = sections[0]?.id ?? 'home'
      for (const section of sections) {
        const top = section.getBoundingClientRect().top
        const passed = atBottom ? top < window.innerHeight : top <= line
        if (passed) current = section.id
      }
      // React skips the re-render when the value hasn't changed.
      setActiveId(current)
    }

    // Scroll events fire many times per frame. requestAnimationFrame
    // runs update at most once per frame, right before the screen redraws.
    let frame = 0
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update() // set the right link on first load (e.g. after a refresh mid-page)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    // Cleanup: React runs this when the Navbar unmounts.
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, []) // [] = set up once, after the first render

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.navbar}>
        <a href="#home" className={styles.logo}>
          <img src="/camila1.svg" alt="Camila Carrillo, home" className={styles.logoImg} />
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.id} className={styles.item}>
              <a
                href={`#${link.id}`}
                className={styles.link}
                aria-current={link.id === activeId ? 'true' : undefined}
                data-label={link.label} // used by CSS to reserve the bold width
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Wavy bottom edge, inside the sticky header so it stays on
          screen. Below the curve it's transparent: page content shows
          through as it scrolls underneath.
          preserveAspectRatio="none" stretches the drawing to any width;
          vectorEffect keeps the line 2.5px thick while it stretches. */}
      <svg
        className={styles.wave}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1280 44"
        preserveAspectRatio="none"
      >
        <path className={styles.waveFill} d="M0 0 H1280 V8 C 920 44, 420 2, 0 32 Z" />
        <path
          className={styles.waveLine}
          d="M1280 8 C 920 44, 420 2, 0 32"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </header>
  )
}

export default Navbar
