import styles from './styles/Navbar.module.css'

const Navbar = () => {
  return (

<nav className={styles.navbar}>
  <a href="#home" className={styles.navbarLogo}>Camila Carrillo</a>
    <ul className={styles.navbarLinks}>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
    </ul>
</nav>
);
};

export default Navbar;