import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaTelegram, FaViber, FaWhatsapp } from 'react-icons/fa6'

export type SocialIconName = 'telegram' | 'viber' | 'whatsapp' | 'instagram' | 'facebook'

const icons: Record<SocialIconName, IconType> = {
  telegram: FaTelegram,
  viber: FaViber,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  facebook: FaFacebookF,
}

export function SocialIcon({ name, size = 24 }: { name: SocialIconName; size?: number }) {
  const Icon = icons[name]
  return <Icon size={size} aria-hidden="true" focusable="false" />
}
