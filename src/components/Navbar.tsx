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

    // The observer calls us whenever a section starts or stops crossing
    // a horizontal line through the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      // Shrink the viewport by 50% from the top and from the bottom,
      // so it becomes that middle line.
      { rootMargin: '-50% 0px -50% 0px' }
    )

    sections.forEach((section) => observer.observe(section))

    // Cleanup: React runs this when the Navbar unmounts.
    return () => observer.disconnect()
  }, []) // [] = run once, after the first render

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.navbar}>
        <a href="#home" className={`bevel ${styles.logo}`}>
          <img src="/camila1.svg" alt="Camila Carrillo, home" className={styles.logoImg} />
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.id} className={styles.item}>
              <a
                href={`#${link.id}`}
                className={styles.link}
                aria-current={link.id === activeId ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
