# VARQS Landing Page

Sitio web de **VARQS Studio**, estudio de diseño arquitectónico residencial. El objetivo es presentar los proyectos de forma visual y elegante, y facilitar que clientes interesados en consultoría arquitectónica se pongan en contacto.

## Tecnologías

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [@fontsource/poppins](https://fontsource.org/fonts/poppins)
- [Lenis](https://lenis.darkroom.engineering/) (smooth scroll)
- [Vitest](https://vitest.dev/) (pruebas unitarias)
- [ESLint 10](https://eslint.org/) y [Prettier](https://prettier.io/)

## Requisitos previos

- [Node.js](https://nodejs.org/) (versión LTS reciente)
- npm (incluido con Node.js)
- Git

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/dylanSS19/VARQSLandingPage.git

# 2. Entrar a la carpeta del proyecto
cd VARQSLandingPage

# 3. Instalar las dependencias
npm install
```

## Uso

```bash
# Servidor de desarrollo (http://localhost:5173)
npm run dev
```

## Scripts disponibles

| Comando                | Descripción                                             |
| ---------------------- | ------------------------------------------------------- |
| `npm run dev`          | Inicia el servidor de desarrollo con recarga en vivo    |
| `npm run build`        | Genera la versión optimizada para producción en `dist/` |
| `npm run preview`      | Sirve localmente la versión generada con `build`        |
| `npm run lint`         | Revisa el código con ESLint                             |
| `npm run test`         | Ejecuta las pruebas unitarias con Vitest                |
| `npm run test:watch`   | Ejecuta Vitest en modo observación                      |
| `npm run format`       | Formatea el código del repositorio con Prettier         |
| `npm run format:check` | Verifica el formato del código sin modificar archivos   |

## Estructura del proyecto

```
VARQSLandingPage/
├── .github/workflows/ci.yml    # Pipeline CI (format, lint, test, build)
├── public/                     # favicon.svg, og-image.png, logo-horizontal-verde.webp
├── src/
│   ├── assets/
│   │   ├── equipo-varqs.webp   # Fotografía del equipo (Nosotros)
│   │   └── projects/           # Subcarpetas por proyecto con WebP y miniaturas thumbs/
│   ├── components/
│   │   ├── layout/             # IntroScreen, Navbar, Footer
│   │   ├── sections/           # HeroCarousel, AboutUs, Projects, Services, Contact
│   │   └── ui/                 # SectionHeading, Icons, FormFields, Reveal, Modals
│   ├── data/                   # Datos centralizados y pruebas (site.js, projects.js, services.js)
│   ├── hooks/                  # useMediaQuery, useReducedMotion, useSmoothScroll, useSwipe
│   ├── utils/                  # format.js, contactValidation.js y sus pruebas
│   ├── App.jsx                 # Composición principal de la página
│   ├── index.css               # Configuración de Tailwind CSS v4 y utilidades
│   └── main.jsx                # Punto de entrada de la aplicación
├── .editorconfig               # Reglas de editor compartidas
├── .prettierrc                 # Configuración de Prettier
├── .prettierignore             # Archivos excluidos del formateo
├── eslint.config.js            # Configuración flat de ESLint
├── index.html                  # Plantilla HTML base con metadatos SEO y Open Graph
├── jsconfig.json               # Configuración de IntelliSense para JSX
├── package.json                # Dependencias y scripts
└── vite.config.js              # Configuración de Vite
```

## Flujo de trabajo

1. Crear una rama nueva a partir de `main` para cada cambio (por ejemplo `feature/seccion-proyectos`).
2. Hacer commits con mensajes claros que describan qué se cambió.
3. Abrir un Pull Request hacia `main`; GitHub Actions verificará formato, lint, pruebas y build.

## Equipo

- **DeringSS** — Desarrollo general
- **Dylan** ([@dylanSS19](https://github.com/dylanSS19)) — Arquitectura de sistemas y despliegues
