import { MdOutlineDirections } from 'react-icons/md'
import styles from './contact-map.module.css'

export function ContactMap({
  embedUrl,
  directionsUrl,
}: {
  embedUrl: string
  directionsUrl: string
}) {
  return (
    <div className={styles.map}>
      <iframe
        src={embedUrl}
        title="Медичний центр «Вербена» на карті"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        className={styles.directions}
        href={directionsUrl}
        target="_blank"
        rel="noopener"
        aria-label="Прокласти маршрут"
      >
        <MdOutlineDirections aria-hidden="true" />
        <span className={styles.directionsText}>Прокласти маршрут</span>
      </a>
    </div>
  )
}
