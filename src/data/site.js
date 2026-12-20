import casaUvitaExterna from '../assets/projects/uvita/casa-uvita-externa.webp'
import casaUvita from '../assets/projects/uvita/casa-uvita.webp'
import oasisSereno from '../assets/projects/oasis-sereno/oasis-sereno.webp'

export const BRAND = {
  name: 'VARQS Studio',
  logo: {
    src: '/logo-horizontal-verde.webp',
    width: 600,
    height: 207,
    alt: 'VARQS Studio',
  },
}

export const CONTACT = {
  email: 'info@varqsstudio.com',
  whatsapp: '+506 8476 1991',
  whatsappNumber: '50684761991',
  instagram: '@varqsstudio',
  instagramUrl: 'https://www.instagram.com/varqsstudio',
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

export const NAV_CTA = {
  label: 'Agenda una llamada',
  href: '#contacto',
}

export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/varqsstudio',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/varqsstudio',
  },
]

export const HERO_SLIDES = [
  {
    id: 'casa-uvita-externa',
    src: casaUvitaExterna,
    width: 1440,
    height: 810,
    caption: 'Casa Uvita Externa / Concepto',
  },
  {
    id: 'casa-uvita',
    src: casaUvita,
    width: 1440,
    height: 810,
    caption: 'Casa Uvita / Concepto',
  },
  {
    id: 'oasis-sereno',
    src: oasisSereno,
    width: 1440,
    height: 810,
    caption: 'Oasis Sereno / Concepto',
  },
]
