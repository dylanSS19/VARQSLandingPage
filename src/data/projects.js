import casaEterFrontal1 from '../assets/projects/eter/casa-eter-frontal-1.webp'
import casaEterFrontal2 from '../assets/projects/eter/casa-eter-frontal-2.webp'
import casaEterInterno from '../assets/projects/eter/casa-eter-interno.webp'
import casaEter from '../assets/projects/eter/casa-eter.webp'
import casaEterFrontal1Thumb from '../assets/projects/eter/thumbs/casa-eter-frontal-1.webp'
import casaEterFrontal2Thumb from '../assets/projects/eter/thumbs/casa-eter-frontal-2.webp'
import casaEterInternoThumb from '../assets/projects/eter/thumbs/casa-eter-interno.webp'
import casaEterThumb from '../assets/projects/eter/thumbs/casa-eter.webp'
import luzDeLuna1 from '../assets/projects/luna/luz-de-luna-1.webp'
import luzDeLuna2 from '../assets/projects/luna/luz-de-luna-2.webp'
import luzDeLuna1Thumb from '../assets/projects/luna/thumbs/luz-de-luna-1.webp'
import luzDeLuna2Thumb from '../assets/projects/luna/thumbs/luz-de-luna-2.webp'
import oasisSereno from '../assets/projects/oasis-sereno/oasis-sereno.webp'
import casaPacifico from '../assets/projects/pacifico/casa-pacifico.webp'
import terraza01 from '../assets/projects/terraza/terraza-01.webp'
import terraza02 from '../assets/projects/terraza/terraza-02.webp'
import terraza03 from '../assets/projects/terraza/terraza-03.webp'
import terraza04 from '../assets/projects/terraza/terraza-04.webp'
import terraza05 from '../assets/projects/terraza/terraza-05.webp'
import terraza06 from '../assets/projects/terraza/terraza-06.webp'
import terraza07 from '../assets/projects/terraza/terraza-07.webp'
import terraza08 from '../assets/projects/terraza/terraza-08.webp'
import terraza09 from '../assets/projects/terraza/terraza-09.webp'
import terraza10 from '../assets/projects/terraza/terraza-10.webp'
import terraza01Thumb from '../assets/projects/terraza/thumbs/terraza-01.webp'
import terraza02Thumb from '../assets/projects/terraza/thumbs/terraza-02.webp'
import terraza03Thumb from '../assets/projects/terraza/thumbs/terraza-03.webp'
import terraza04Thumb from '../assets/projects/terraza/thumbs/terraza-04.webp'
import terraza05Thumb from '../assets/projects/terraza/thumbs/terraza-05.webp'
import terraza06Thumb from '../assets/projects/terraza/thumbs/terraza-06.webp'
import terraza07Thumb from '../assets/projects/terraza/thumbs/terraza-07.webp'
import terraza08Thumb from '../assets/projects/terraza/thumbs/terraza-08.webp'
import terraza09Thumb from '../assets/projects/terraza/thumbs/terraza-09.webp'
import terraza10Thumb from '../assets/projects/terraza/thumbs/terraza-10.webp'
import casaUvitaExternaThumb from '../assets/projects/uvita/thumbs/casa-uvita-externa.webp'
import casaUvitaThumb from '../assets/projects/uvita/thumbs/casa-uvita.webp'
import casaUvitaExterna from '../assets/projects/uvita/casa-uvita-externa.webp'
import casaUvita from '../assets/projects/uvita/casa-uvita.webp'

const CASAH_MODULES = import.meta.glob('../assets/projects/casah/*.webp', {
  eager: true,
  import: 'default',
})

const CASAH_THUMB_MODULES = import.meta.glob(
  '../assets/projects/casah/thumbs/*.webp',
  {
    eager: true,
    import: 'default',
  },
)

const CASAH_THUMBS_BY_ID = Object.fromEntries(
  Object.entries(CASAH_THUMB_MODULES).map(([path, src]) => [
    path.match(/\/([^/]+)\.webp$/)?.[1] ?? path,
    src,
  ]),
)

const CASAH_DIMENSIONS_BY_ID = {
  'casah-01': [1440, 1080],
  'casah-02': [1440, 1080],
  'casah-03': [1440, 1080],
  'casah-04': [1440, 1080],
  'casah-05': [1440, 1080],
  'casah-06': [1440, 810],
  'casah-07': [1440, 810],
  'casah-08': [1080, 1440],
  'casah-09': [1440, 810],
  'casah-10': [1440, 1080],
  'casah-11': [1440, 1080],
  'casah-12': [1440, 810],
  'casah-13': [1440, 810],
  'casah-14': [1440, 810],
  'casah-15': [1080, 1440],
  'casah-16': [1440, 810],
  'casah-17': [1440, 810],
  'casah-18': [1440, 1080],
  'casah-19': [1080, 1440],
  'casah-20': [1440, 810],
  'casah-21': [810, 1440],
  'casah-22': [1080, 1440],
  'casah-23': [1080, 1440],
  'casah-24': [1440, 1080],
  'casah-25': [1440, 1080],
  'casah-26': [1440, 1080],
}

const DEFAULT_CASAH_DIMENSIONS = [1440, 1080]

const CASAH_GALLERY = Object.keys(CASAH_MODULES)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((path, i) => {
    const fileId =
      path.match(/\/([^/]+)\.webp$/)?.[1] ??
      `casah-${String(i + 1).padStart(2, '0')}`
    const [width, height] =
      CASAH_DIMENSIONS_BY_ID[fileId] ?? DEFAULT_CASAH_DIMENSIONS
    return {
      id: fileId,
      src: CASAH_MODULES[path],
      thumb: CASAH_THUMBS_BY_ID[fileId] ?? CASAH_MODULES[path],
      width,
      height,
      alt: `CASAH, vista ${i + 1}`,
    }
  })

const casahCover = CASAH_GALLERY[0]

const TERRAZA_GALLERY = [
  {
    id: 'terraza-01',
    src: terraza01,
    thumb: terraza01Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-02',
    src: terraza02,
    thumb: terraza02Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-03',
    src: terraza03,
    thumb: terraza03Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-04',
    src: terraza04,
    thumb: terraza04Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-05',
    src: terraza05,
    thumb: terraza05Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-06',
    src: terraza06,
    thumb: terraza06Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-07',
    src: terraza07,
    thumb: terraza07Thumb,
    width: 1440,
    height: 901,
  },
  {
    id: 'terraza-08',
    src: terraza08,
    thumb: terraza08Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-09',
    src: terraza09,
    thumb: terraza09Thumb,
    width: 1440,
    height: 810,
  },
  {
    id: 'terraza-10',
    src: terraza10,
    thumb: terraza10Thumb,
    width: 1440,
    height: 810,
  },
].map((item, i) => ({
  ...item,
  alt: `Proyecto Terraza, vista ${i + 1}`,
}))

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
        thumb: casaUvitaExternaThumb,
        width: 1440,
        height: 810,
        alt: 'Casa Uvita, vista exterior principal',
      },
      {
        id: 'casa-uvita-2',
        src: casaUvita,
        thumb: casaUvitaThumb,
        width: 1440,
        height: 810,
        alt: 'Casa Uvita, perspectiva complementaria',
      },
    ],
  },
  ...(casahCover
    ? [
        {
          id: 'casah',
          title: 'CASAH',
          category: 'Residencial / Montaña',
          image: {
            src: casahCover.src,
            width: casahCover.width,
            height: casahCover.height,
            alt: 'Vista exterior de CASAH en entorno de montaña con revestimiento en piedra y cubierta metálica',
          },
          gallery: CASAH_GALLERY,
        },
      ]
    : []),
  {
    id: 'casa-eter',
    title: 'Casa Éter',
    category: 'Residencial / Concepto',
    image: {
      src: casaEter,
      width: 810,
      height: 1440,
      position: 'object-[50%_62%]',
      alt: 'Fachada lateral de Casa Éter con ventanales circulares y vegetación tropical',
    },
    gallery: [
      {
        id: 'casa-eter-1',
        src: casaEter,
        thumb: casaEterThumb,
        width: 810,
        height: 1440,
        alt: 'Casa Éter, vista lateral con ventanales circulares',
      },
      {
        id: 'casa-eter-2',
        src: casaEterFrontal1,
        thumb: casaEterFrontal1Thumb,
        width: 810,
        height: 1440,
        alt: 'Casa Éter, fachada frontal simétrica',
      },
      {
        id: 'casa-eter-3',
        src: casaEterFrontal2,
        thumb: casaEterFrontal2Thumb,
        width: 810,
        height: 1440,
        alt: 'Casa Éter, perspectiva frontal y cochera techada',
      },
      {
        id: 'casa-eter-4',
        src: casaEterInterno,
        thumb: casaEterInternoThumb,
        width: 962,
        height: 1440,
        alt: 'Casa Éter, espacio interior contemporáneo',
      },
    ],
  },
  {
    id: 'luz-de-luna',
    title: 'Casa Luz de Luna',
    category: 'Residencial / Concepto',
    image: {
      src: luzDeLuna2,
      width: 1440,
      height: 994,
      alt: 'Perspectiva principal de Casa Luz de Luna',
    },
    gallery: [
      {
        id: 'luz-de-luna-2',
        src: luzDeLuna2,
        thumb: luzDeLuna2Thumb,
        width: 1440,
        height: 994,
        alt: 'Casa Luz de Luna, vista general',
      },
      {
        id: 'luz-de-luna-1',
        src: luzDeLuna1,
        thumb: luzDeLuna1Thumb,
        width: 1080,
        height: 1440,
        alt: 'Casa Luz de Luna, patio interior y doble altura',
      },
    ],
  },
  {
    id: 'terraza',
    title: 'Proyecto Terraza',
    category: 'Exterior / Terraza residencial',
    image: {
      src: terraza01,
      width: 1440,
      height: 810,
      alt: 'Área social exterior con pérgola, parrilla y muro en piedra del Proyecto Terraza',
    },
    gallery: TERRAZA_GALLERY,
  },
  {
    id: 'casa-pacifico',
    title: 'Casa Pacífico',
    category: 'Residencial / Concepto',
    image: {
      src: casaPacifico,
      width: 960,
      height: 1282,
      position: 'object-[50%_35%]',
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
    ],
  },
]
