# facusagasti.github.io

Portfolio personal de **Facundo Sagasti** — Desarrollador de Software Jr. | QA / Tester TI.

Vite + React + TypeScript · Tailwind CSS v4 · Framer Motion · Three.js (@react-three/fiber + drei) · deploy con GitHub Actions a GitHub Pages.

## Desarrollo

```bash
npm install
npm run dev       # servidor de desarrollo
npm run lint      # ESLint (incluye reglas de accesibilidad jsx-a11y)
npm run build     # chequeo de tipos + build de producción en dist/
npm run preview   # sirve dist/ en http://localhost:4173
```

## Editar contenido

Todo el texto vive en [`src/data/profile.ts`](src/data/profile.ts): datos personales, proyectos, experiencia, skills, educación e idiomas.

Para sumar un proyecto, agregá un objeto al array `projects`:

```ts
{
  title: 'Mi proyecto',
  subtitle: 'Descripción corta',
  period: '2027',
  description: '…',
  highlights: ['…'],
  stack: ['React', '.NET'],
  image: { src: '/projects/mi-proyecto.webp', alt: 'Captura de Mi proyecto' }, // opcional, en public/projects/
  repo: 'https://github.com/FacuSagasti/mi-proyecto',                        // opcional
  demo: 'https://…',                                                           // opcional
}
```

Los íconos se referencian por clave; el registro está en `src/components/ui/icons.ts`.

## Archivos estáticos

- `public/cv-facundo-sagasti.pdf` — CV que enlaza el botón "Descargar CV" (agregarlo a mano).
- `public/og-image.png` y `public/apple-touch-icon.png` — se regeneran con `bash scripts/generate-images.sh` (usa Chrome headless; plantilla en `scripts/og-image.html`).

## Deploy

Cada push a `main` corre `.github/workflows/deploy.yml` (lint → build → publicación en GitHub Pages).
En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
