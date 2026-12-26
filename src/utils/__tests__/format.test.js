import { describe, expect, it } from 'vitest'
import { buildWhatsAppUrl, pad } from '../format'

describe('pad', () => {
  it('agrega cero inicial a números de un dígito', () => {
    expect(pad(1)).toBe('01')
    expect(pad(9)).toBe('09')
  })

  it('conserva números de dos o más dígitos', () => {
    expect(pad(10)).toBe('10')
    expect(pad(26)).toBe('26')
  })
})

describe('buildWhatsAppUrl', () => {
  it('construye la URL de WhatsApp con los datos codificados y el consentimiento de privacidad', () => {
    const url = buildWhatsAppUrl('50684761991', {
      name: 'Ana Pérez',
      email: 'ana@correo.com',
      phone: '+506 8888 8888',
      projectType: 'Vivienda nueva (diseño desde cero)',
      budget: '$100 000 – $200 000',
      location: 'San José, Escazú',
      message: 'Casa contemporánea de una planta.',
    })

    expect(url.startsWith('https://wa.me/50684761991?text=')).toBe(true)

    const decoded = decodeURIComponent(url.split('?text=')[1])
    expect(decoded).toContain('Nombre: Ana Pérez')
    expect(decoded).toContain('Correo: ana@correo.com')
    expect(decoded).toContain('Ubicación del terreno: San José, Escazú')
    expect(decoded).toContain('Consentimiento de privacidad: Aceptado')
  })
})
