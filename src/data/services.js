import equipoVarqs from '../assets/equipo-varqs.webp'

export const ABOUT_IMAGE = {
  src: equipoVarqs,
  width: 819,
  height: 1024,
  alt: 'Antonio y Gabriel, arquitectos fundadores de VARQS Studio, en su mesa de trabajo con planos y libros de arquitectura',
}

export const ABOUT_VALUES = [
  {
    id: 'proposito',
    title: 'Diseño con propósito',
    text: 'Transformamos ideas y referencias en espacios coherentes y bien resueltos.',
  },
  {
    id: 'acompanamiento',
    title: 'Acompañamiento constante',
    text: 'Reuniones de seguimiento semanales durante todo el proceso.',
  },
  {
    id: 'vision',
    title: 'Visión integral',
    text: 'Del anteproyecto a los planos constructivos, permisos y presupuesto de obra.',
  },
]

export const SERVICES = [
  {
    id: 'analisis-sitio',
    title: 'Análisis de sitio',
    text: 'Visita inicial y levantamiento de información del terreno.',
    iconKey: 'search',
  },
  {
    id: 'anteproyecto',
    title: 'Anteproyecto arquitectónico',
    text: 'Diseño conceptual, planos base y visualizaciones 3D.',
    iconKey: 'pen-tool',
  },
  {
    id: 'desarrollo-tecnico',
    title: 'Desarrollo técnico',
    text: 'Planos constructivos, eléctricos, mecánicos y estructurales.',
    iconKey: 'file-text',
  },
  {
    id: 'permisos-tramites',
    title: 'Permisos y trámites',
    text: 'Gestión y acompañamiento en procesos municipales.',
    iconKey: 'layers',
  },
  {
    id: 'presupuesto-obra',
    title: 'Presupuesto de obra',
    text: 'Costos de materiales, mano de obra y subcontratos.',
    iconKey: 'dollar',
  },
  {
    id: 'inspeccion-obra',
    title: 'Inspección de obra',
    text: 'Visitas de inspección durante la construcción, ejecutada por constructoras aliadas.',
    iconKey: 'check-circle',
  },
]

export const CONTACT_HIGHLIGHTS = [
  {
    id: 'visualizar',
    title: 'Visualizar antes de decidir',
    text: 'Presentamos recursos gráficos y recorridos virtuales para que el cliente entienda el espacio antes de construir.',
  },
  {
    id: 'materialidad',
    title: 'Materialidad y atmósfera',
    text: 'Los moodboards ayudan a alinear estilo, sensaciones, acabados y criterios de diseño desde etapas tempranas.',
  },
  {
    id: 'ajustes',
    title: 'Ajustes con dirección',
    text: 'Revisamos observaciones iniciales sin perder coherencia entre necesidades, presupuesto y propuesta arquitectónica.',
  },
]

export const PROJECT_TYPES = [
  'Vivienda nueva (diseño desde cero)',
  'Otro (cuéntanos en tu mensaje)',
]

export const BUDGET_RANGES = [
  'Menos de $50 000',
  '$50 000 – $100 000',
  '$100 000 – $200 000',
  '$200 000 – $400 000',
  'Más de $400 000',
]
