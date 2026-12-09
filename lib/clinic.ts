import type { SocialIconName } from '@/components/social-icon'
export const site = {
  name: 'Медичний центр «Вербена»',
  url: 'https://verbena-med.com.ua',
  phone: '+38 077 670 07 07',
  telephone: '+380776700707',
  email: 'medgynocology@ukr.net',
  address: 'м. Хмельницький, вул. Подільська, 10',
  directions: 'https://maps.app.goo.gl/iQ1XjXF6C3PPRdJj6',
  map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2595.0378782193075!2d26.976801000000005!3d49.4270979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473206fbaa1ee47f%3A0x6bb761939202c7b1!2z0LLRg9C70LjRhtGPINCf0L7QtNGW0LvRjNGB0YzQutCwLCAxMCwg0KXQvNC10LvRjNC90LjRhtGM0LrQuNC5LCDQpdC80LXQu9GM0L3QuNGG0YzQutCwINC-0LHQu9Cw0YHRgtGMLCAyOTAwMA!5e0!3m2!1suk!2sua!4v1777227201372!5m2!1suk!2sua',
  description:
    'Медичний центр «Вербена» у Хмельницькому. Гінекологія, онкогінекологія, УЗД, кольпоскопія, ПАП-тест, вакцинація проти ВПЛ та оперативна гінекологія.',
}

export const navigation = [
  { label: 'Головна', href: '/' },
  { label: 'Лікарі', href: '/doctors/' },
  { label: 'Про центр', href: '/about-the-clinic/' },
  { label: 'Послуги', href: '/services/' },
  { label: 'Ціни', href: '/prices/' },
  { label: 'Блог', href: '/blog/' },
  { label: 'Контакти', href: '/contacts/' },
]

export const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: 'Telegram', href: 'https://t.me/+380776700707', icon: 'telegram' },
  { label: 'Viber', href: 'viber://chat?number=%2B380776700707', icon: 'viber' },
  { label: 'WhatsApp', href: 'https://wa.me/380776700707', icon: 'whatsapp' },
  { label: 'Instagram', href: 'https://www.instagram.com/verbena.med/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/tanya.piatnitska', icon: 'facebook' },
]
