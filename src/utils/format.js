export const pad = (number) => String(number).padStart(2, '0')

export function buildWhatsAppUrl(phoneNumber, data) {
  const message = [
    'Hola VARQS Studio, quiero solicitar una consulta de diseño.',
    '',
    `Nombre: ${data.name}`,
    `Correo: ${data.email}`,
    `Teléfono: ${data.phone}`,
    `Tipo de proyecto: ${data.projectType}`,
    `Inversión estimada: ${data.budget}`,
    `Ubicación del terreno: ${data.location}`,
    '',
    `Sobre el proyecto: ${data.message}`,
    '',
    'Consentimiento de privacidad: Aceptado',
  ].join('\n')

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}
