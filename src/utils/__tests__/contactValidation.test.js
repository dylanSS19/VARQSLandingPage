import { describe, expect, it } from 'vitest'
import { validateContactData } from '../contactValidation'

const validPayload = {
  name: '  Carlos Mora  ',
  email: '  carlos@ejemplo.com  ',
  phone: '+506 8888-8888',
  projectType: 'Vivienda nueva (diseño desde cero)',
  budget: '$100 000 – $200 000',
  location: 'Guanacaste, Tamarindo',
  message: '  Queremos diseñar una casa minimalista.  ',
}

describe('validateContactData', () => {
  it('limpia espacios y acepta datos válidos', () => {
    const { cleaned, errors } = validateContactData(validPayload)
    expect(errors).toEqual({})
    expect(cleaned.name).toBe('Carlos Mora')
    expect(cleaned.email).toBe('carlos@ejemplo.com')
    expect(cleaned.message).toBe('Queremos diseñar una casa minimalista.')
  })

  it('rechaza campos vacíos o solo con espacios', () => {
    const { errors } = validateContactData({
      ...validPayload,
      name: '   ',
      location: '',
      message: '  ',
    })
    expect(errors.name).toBeDefined()
    expect(errors.location).toBeDefined()
    expect(errors.message).toBeDefined()
  })

  it('valida formato de correo electrónico', () => {
    const { errors } = validateContactData({
      ...validPayload,
      email: 'correo-invalido',
    })
    expect(errors.email).toBeDefined()
  })

  it('exige al menos 8 dígitos en el teléfono', () => {
    const { errors } = validateContactData({
      ...validPayload,
      phone: '+506 123',
    })
    expect(errors.phone).toBeDefined()
  })

  it('exige tipo de proyecto y presupuesto', () => {
    const { errors } = validateContactData({
      ...validPayload,
      projectType: '',
      budget: '',
    })
    expect(errors.projectType).toBeDefined()
    expect(errors.budget).toBeDefined()
  })
})
