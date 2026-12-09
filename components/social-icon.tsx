import type { ReactNode } from 'react'

export type SocialIconName = 'telegram' | 'viber' | 'whatsapp' | 'instagram' | 'facebook'

const icons: Record<SocialIconName, ReactNode> = {
  telegram: (
    <>
      <path d="m21.5 3.5-19 7.3 6.4 2.4 2.4 7.3 3.6-4.6 4.8 3.6z" />
      <path d="m8.9 13.2 12.6-9.7" />
    </>
  ),
  viber: (
    <>
      <path d="M12 2.5c-5.6 0-8.5 1.6-8.5 7.6 0 3.6 1 5.6 3.5 6.7v4.7l3.3-3.6c.6.1 1.1.1 1.7.1 5.6 0 8.5-1.6 8.5-7.9S17.6 2.5 12 2.5z" />
      <path d="M9.4 7.2c-.6 0-1.4.7-1.2 1.6.5 2.6 2.3 4.5 5 5.3.9.3 1.7-.4 1.8-1l-1.6-1.2-1 .7a4 4 0 0 1-2-2l.6-1z" />
      <path d="M12.8 6.2a4.2 4.2 0 0 1 4 4" />
      <path d="M12.8 8.3a2.1 2.1 0 0 1 1.9 1.9" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3 21l1.4-4.6A9 9 0 1 1 7.7 19.8z" />
      <path d="M9.2 7.6c-.7 0-1.6.8-1.4 1.9.6 3 2.9 5.4 6 6.3 1 .3 2-.5 2.1-1.2l-1.9-1.4-1.1.8a4.6 4.6 0 0 1-2.3-2.3l.7-1.1z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
    </>
  ),
  facebook: (
    <path d="M17.5 2.5h-3a4.5 4.5 0 0 0-4.5 4.5v3H7v4h3v7.5h4V14h3l1-4h-4V7a1 1 0 0 1 1-1h2.5z" />
  ),
}

export function SocialIcon({ name, size = 24 }: { name: SocialIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  )
}
