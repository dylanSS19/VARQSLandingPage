import casaPacifico from '../assets/casa-pacifico.webp'
import casaUvitaExterna from '../assets/casa-uvita-externa.webp'
import oasisSereno from '../assets/oasis-sereno.webp'

export const PROJECTS = [
  {
    id: 'casa-uvita',
    title: 'Casa Uvita',
    category: 'Residencial / Exploración conceptual',
    image: {
      src: casaUvitaExterna,
      width: 1440,
      height: 810,
      alt: 'Vista exterior de Casa Uvita rodeada de vegetación tropical',
    },
    gallery: [
      {
        id: 'casa-uvita-1',
        src: casaUvitaExterna,
        width: 1440,
        height: 810,
        alt: 'Casa Uvita, vista exterior principal',
      },
      {
        id: 'casa-uvita-2',
        src: casaPacifico,
        width: 960,
        height: 1282,
        alt: 'Casa Uvita, detalle arquitectónico de fachada',
      },
      {
        id: 'casa-uvita-3',
        src: oasisSereno,
        width: 1440,
        height: 810,
        alt: 'Casa Uvita, perspectiva de terraza y piscina',
      },
    ],
  },
  {
    id: 'casa-pacifico',
    title: 'Casa Pacífico',
    category: 'Residencial / Concepto',
    image: {
      src: casaPacifico,
      width: 960,
      height: 1282,
      alt: 'Fachada contemporánea de Casa Pacífico',
    },
    gallery: [
      {
        id: 'casa-pacifico-1',
        src: casaPacifico,
        width: 960,
        height: 1282,
        alt: 'Casa Pacífico, vista principal de fachada',
      },
      {
        id: 'casa-pacifico-2',
        src: casaUvitaExterna,
        width: 1440,
        height: 810,
        alt: 'Casa Pacífico, integración con el entorno exterior',
      },
      {
        id: 'casa-pacifico-3',
        src: oasisSereno,
        width: 1440,
        height: 810,
        alt: 'Casa Pacífico, área social y jardín',
      },
    ],
  },
  {
    id: 'oasis-sereno',
    title: 'Oasis Sereno',
    category: 'Residencial / Concepto',
    image: {
      src: oasisSereno,
      width: 1440,
      height: 810,
      alt: 'Perspectiva arquitectónica de Oasis Sereno',
    },
    gallery: [
      {
        id: 'oasis-sereno-1',
        src: oasisSereno,
        width: 1440,
        height: 810,
        alt: 'Oasis Sereno, vista general del proyecto',
      },
      {
        id: 'oasis-sereno-2',
        src: casaUvitaExterna,
        width: 1440,
        height: 810,
        alt: 'Oasis Sereno, vista exterior complementaria',
      },
      {
        id: 'oasis-sereno-3',
        src: casaPacifico,
        width: 960,
        height: 1282,
        alt: 'Oasis Sereno, detalle de volumetría',
      },
    ],
  },
]
