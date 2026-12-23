import styles from './styles/Tag.module.css'

type TagProps = {
  label: string
}

// A small rounded chip, e.g. a technology on a project card. It renders
// a <span>, so it can go anywhere: wrap it in an <li> when it's part of a list.
function Tag({ label }: TagProps) {
  return <span className={styles.tag}>{label}</span>
}

export default Tag
