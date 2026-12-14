# CONTEXT.md — Reglas para trabajar en este repo

Guía explícita para agentes/personas. Prioridad: consistencia, reutilización, cero duplicación.

## Stack y comandos
- Astro 5 + Tailwind v4 (`@tailwindcss/vite`). Estilos globales: `src/styles/global.css`.
- Build (verificación): `npm run build` (22 páginas). No hay script `check`.
- Dev: `astro dev --background` (ver AGENTS.md). No usar `cd && ...`; usar `workdir`.
- Docs Astro: https://docs.astro.build

## Arquitectura (fuente de verdad)
- `src/pages/`: páginas delgadas (composición). `src/pages/[slug].astro` genera formaciones por slug.
- `src/components/`: UI reutilizable. Bloques de formación en `src/components/formacion/Bloque*.astro`.
- `src/components/blocks/`: bloques de secciones de página.
- `src/data/`: estructura/tipos/datos estáticos. `src/data/componentes.ts` define tipos `Bloque*`.
- `src/content/` (content collections, fuente única de contenido editable):
  - `formaciones/*.md`: metadata de formaciones (titulo/categoria/descripcion/kicker/duracion/modalidad/dirigidoA/imagen/peso/slug).
  - `docentes/*.md`: plantel (nombre/foto/puesto/redes/peso + bio en body).
  - También: `grupos-de-estudio/`, `articulos-investigaciones/`, `content-ebooks/`.
- `src/data/formaciones.ts`: SOLO estructura de página de formación (`slug`, `intro`, `secciones`/bloques). No duplicar metadata que vive en el `.md`.
- `src/data/home.ts`: orden/composición de home; los carruseles reales los renderizan `Plantel.astro` y `FormacionesCarouselN.astro` (collection).
- `src/scripts/`: JS cliente en módulos TS (importado por componentes). No scripts inline grandes.
- `src/lib/`: helpers (`link.ts` rutas/base, `persona.ts`, `image-meta.ts` dims para imágenes en `public/`).

## Estilos (reglas duras)
- Usar tokens de `src/styles/global.css` (`@theme`: `--color-*`, `--text-*`, `--font-*`, `--gutter`). NO hex literales en componentes/páginas.
- Para transparencias: `color-mix(in srgb, var(--color-*) N%, transparent)`.
- Usar utilities globales existentes: `.contenedor`, `.contenedor-lectura`, `.full-bleed`, `.nav-carrusel`, `.focus-anillo`, `.sin-movimiento`.
- No agregar `<style>` local si alcanza con token/utility/global. Si un patrón se repite, promoverlo a `global.css` o componente.
- No estilos inline salvo caso puntual ya existente/inevitable; preferir clases/tokens.
- Respetar `prefers-reduced-motion` (`.sin-movimiento` o media query) en animaciones/carruseles.

## Componentes y patrones
- Botones/enlaces tipo botón: usar `src/components/Boton.astro` (variantes existentes). No inventar strings de clases nuevos.
- Reusar antes de crear: `EncabezadoSeccion.astro`, `EstadoVacio.astro`, `ControlesCarrusel.astro`, `VolverInicio.astro`, `ModalPersona.astro`, `Avatar.astro`, `IconoChevron.astro`.
- Nuevo bloque de formación:
  1. Agregar tipo en `src/data/componentes.ts`.
  2. Crear `src/components/formacion/BloqueX.astro`.
  3. Registrar en el mapa de `src/components/formacion/BloqueRender.astro`.
  4. Usarlo en datos (`src/data/formaciones.ts` / ejemplos) y en roadmap.
- Mantener HTML semántico (jerarquía de headings, `main`, labels/ARIA, `alt`).

## Imágenes
- Usar `<Image />` de `astro:assets`; NO `<img>` directo (salvo caso remoto/limitación justificada).
- Imágenes en `public/` con `<Image>`: pasar `width` y `height`. Obtener dims con `dimsForPublic('/ruta/en/public.ext')` de `src/lib/image-meta.ts`.
- Imágenes remotas: permitir dominio en `astro.config.mjs` (`image.domains`/`remotePatterns`).
- Rutas internas con `link()`/`base` (`src/lib/link.ts`) cuando corresponda.

## Contenido
- Editar contenido en `src/content/*.md` (collection), no duplicar en `src/data/*.ts`.
- Si se agrega campo de contenido: actualizar schema en `src/content.config.ts`, luego consumidores.
- Nombres/orden de docentes: `nombre`, `puesto`, `foto`, `peso`, redes en frontmatter; bio en body markdown.

## Roadmap (obligatorio al agregar UI)
- Todo bloque/componente UI nuevo o variante visible se documenta en `/roadmap`.
- Agregar ejemplo en `src/data/roadmap-ejemplos.ts` (o data del mismo dominio).
- Renderizarlo en `src/pages/roadmap.astro` con la sección/etiqueta correspondiente (seguir patrón existente).
- Verificar en build y revisar visualmente `/roadmap`.

## Git (obligatorio)
- NO subir secretos, `.env`, `dist/`, `node_modules/`, archivos personales de IDE, dumps, ni cambios locales.
- Mensaje de commit conciso, estilo del repo (`refactor(scope): ...` / `feat(scope): ...`).
- No `git add .` ciego. No amend/force-push/rebase destructivo salvo pedido explícito.
- Respetar cambios locales del usuario que no sean parte de la tarea.

## Checklist rápido antes de cerrar
- `npm run build` OK.
- Sin hex nuevos, sin `<img>` nuevos, sin datos duplicados.
- Cambio visible => ejemplo en `/roadmap`.
