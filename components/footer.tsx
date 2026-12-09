import Link from 'next/link'
import { MdOutlineMail, MdOutlinePhone, MdOutlinePlace } from 'react-icons/md'
import { Brand } from '@/components/brand'
import { SocialIcon } from '@/components/social-icon'
import { navigation, site, socials } from '@/lib/site'
import styles from './footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerGrid}`}>
        <div>
          <h2>Контакти</h2>
          <ul className={styles.footerContacts}>
            <li>
              <a href={site.directions}>
                <MdOutlinePlace aria-hidden="true" /> {site.address}
              </a>
            </li>
            <li>
              <a href={`tel:${site.telephone}`}>
                <MdOutlinePhone aria-hidden="true" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <MdOutlineMail aria-hidden="true" /> {site.email}
              </a>
            </li>
          </ul>
          <div className={styles.socialIcons}>
            {socials.map(({ label, href, icon }) => (
              <a key={label} href={href} aria-label={label}>
                <SocialIcon name={icon} size={32} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2>Категорії</h2>
          <nav aria-label="Меню внизу сторінки" className={styles.footerLinks}>
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <Brand footer />
      </div>
      <div className={styles.footerBottom}>{site.name}</div>
    </footer>
  )
}
