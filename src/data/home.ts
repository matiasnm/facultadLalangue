/**
 * home.ts — datos de la home (`src/pages/index.astro`).
 *
 * Reutiliza las secciones compartidas de facultad.ts sin
 * duplicar texto y agrega lo nuevo de la home: los dos carruseles (plantel y
 * formaciones) y el cierre "Tender puentes", que absorbe las Preguntas
 * Frecuentes. El hero vive escrito en index.astro.
 *
 * El render se define UNA VEZ en BloqueRender.astro.
 */
import { carrusel, titulo, texto, lista } from './componentes';
import type { BloqueCarrusel, BloquePagina } from './componentes';
import {
	seccionMetodologia,
	seccionModeloAcademico,
	seccionEstadisticas,
	seccionInstitucionParaTiSi,
	seccionSalidaLaboral,
	seccionSupervisionHome,
	seccionFaqs,
} from './facultad';

/* ── Carruseles (marcadores de orden) ──────────────────────────────── */
/* Render real: Plantel.astro y FormacionesCarouselN.astro (content collections). */

export const carruselPlantel: BloquePagina = carrusel({
	titulo: 'Plantel',
	variante: 'personas',
	items: [],
	id: 'plantel',
});

export const carruselFormaciones: BloqueCarrusel = carrusel({
	titulo: 'Nuestras formaciones',
	variante: 'tarjetas',
	items: [],
	id: 'formaciones',
});

/* ── Cierre: Tender puentes ─────────────────────────────────────────── */

export const seccionCierre: BloquePagina[] = [
	titulo('Tender puentes', 2, undefined, 'cierre'),
	texto([
		'Lalangue busca contribuir al desarrollo del pensamiento clínico contemporáneo que aborde los desafíos culturales, sociales y tecnológicos de nuestro tiempo, estableciendo la formación clínica como un proceso que combina:',
	]),
	lista([
		'Estudio teórico riguroso',
		'Práctica clínica supervisada',
		'Trabajo colectivo en una comunidad académica internacional',
	]),
	texto('Escuchando las inquietudes de la época, optando por desempeñar un papel protagónico en una era profundamente tecnificada e individualizada, para tender puentes.'),
];

/* ── Composición de la home (después del hero) ──────────────────────── */

export const homeSecciones: BloquePagina[] = [
	carruselPlantel,
	carruselFormaciones,
	...seccionMetodologia,
	...seccionModeloAcademico,
	...seccionEstadisticas,
	...seccionInstitucionParaTiSi,
	...seccionSalidaLaboral,
	...seccionSupervisionHome,
	...seccionCierre,
	...seccionFaqs,
];
