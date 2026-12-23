import SectionHeader from './SectionHeader'
import { WHATS_NEW, type TileFooter } from '../data/whatsNew'
import { LAST_UPDATED } from '../data/site'
import styles from './styles/WhatsNew.module.css'

const updatedDate = (
  <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label.toLowerCase()}</time>
)

// The bottom row of a tile. Checking footer.kind "narrows" the type:
// inside the if, TypeScript knows footer has href and text.
function TileFooterRow({ footer }: { footer: TileFooter }) {
  if (footer.kind === 'link') {
    return (
      <a href={footer.href} className={styles.footerLink}>
        {footer.text}
        <span aria-hidden="true">→</span>
      </a>
    )
  }
  return <p className={styles.footer}>updated {updatedDate}</p>
}

function WhatsNew() {
  return (
    <section aria-labelledby="whats-new-title">
      {/* Wavy top edge with a dashed line along it */}
      <svg
        className={styles.wave}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1280 40"
        preserveAspectRatio="none"
      >
        <path className={styles.waveFill} d="M0 40 V22 C 360 0, 860 40, 1280 12 V40 Z" />
        <path
          className={styles.waveLine}
          d="M0 22 C 360 0, 860 40, 1280 12"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className={styles.band}>
        <div className={styles.inner}>
          <SectionHeader
            headingId="whats-new-title"
            title="What’s new"
            meta={<>{WHATS_NEW.length} updates · {updatedDate}</>}
          />

          <div className={styles.tiles}>
            {WHATS_NEW.map((tile, index) => (
              <article
                key={tile.title}
                className={`${styles.tile} ${tile.tone === 'lime' ? styles.lime : ''}`}
              >
                <div className={styles.body}>
                  <p className={styles.kicker}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.dot} aria-hidden="true" />
                    {tile.label}
                  </p>
                  <h3 className={styles.title}>{tile.title}</h3>
                  {tile.description && <p className={styles.description}>{tile.description}</p>}
                </div>
                <TileFooterRow footer={tile.footer} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatsNew
