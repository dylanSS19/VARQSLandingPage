export function validateContactData(rawData) {
  const cleaned = {
    name: String(rawData.name ?? '').trim(),
    email: String(rawData.email ?? '').trim(),
    phone: String(rawData.phone ?? '').trim(),
    projectType: String(rawData.projectType ?? '').trim(),
    budget: String(rawData.budget ?? '').trim(),
    location: String(rawData.location ?? '').trim(),
    message: String(rawData.message ?? '').trim(),
  }

  const errors = {}
  if (!cleaned.name) errors.name = 'Ingresa tu nombre completo.'
  if (!cleaned.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned.email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  const phoneDigits = cleaned.phone.replace(/\D/g, '')
  if (phoneDigits.length < 8) {
    errors.phone = 'Ingresa un número de teléfono válido (mínimo 8 dígitos).'
  }

  if (!cleaned.projectType) {
    errors.projectType = 'Selecciona un tipo de proyecto.'
  }
  if (!cleaned.budget) errors.budget = 'Selecciona un rango de inversión.'
  if (!cleaned.location) errors.location = 'Indica la ubicación del terreno.'
  if (!cleaned.message) {
    errors.message = 'Cuéntanos brevemente sobre tu proyecto.'
  }

  return { cleaned, errors }
}
