/**
 * Contrato y documentación de los botones del sitio.
 *
 * `VarianteBoton` es la fuente única del tipo usado por `Boton.astro` y por el
 * apartado "Botones" de /roadmap. El resto del objeto es documentación: no
 * genera estilos, solo los describe para que el roadmap sea la fuente de verdad
 * visual (ver README.md).
 */
export type VarianteBoton =
	| 'primario'
	| 'invertido'
	| 'acento'
	| 'acento-claro'
	| 'chico'
	| 'compacto'
	| 'beca'
	| 'link';

export interface BotonDoc {
	variant: VarianteBoton;
	desc: string;
	specs: [string, string][];
	usos: string[];
	ejemplo: string;
	/** Texto decorativo anterior a la etiqueta (p. ej. la flecha del back-link). */
	prefijo?: string;
	icono?: 'play';
	tamano?: 'lg' | 'md';
	nota?: string;
}

export const botones: BotonDoc[] = [
	{
		variant: 'primario',
		desc: 'CTA principal sobre fondos claros',
		specs: [
			['Fondo', '--color-brand (#8c1c3f)'],
			['Texto', 'blanco · font-display, 1rem, 600, uppercase'],
			['Padding', 'px-8 py-3 (2rem / 0.75rem)'],
			['Radio', 'rounded-md (0.375rem)'],
			['Hover', '--color-brand-dark · sin subrayado'],
		],
		usos: ['Bloques CTA y enlaces de formación', 'Popup de ebook', 'Agendar entrevista'],
		ejemplo: 'Ver formación',
	},
	{
		variant: 'invertido',
		desc: 'CTA sobre el hero y las bandas vino',
		specs: [
			['Fondo', '--color-background'],
			['Texto', '--color-brand · font-display, 1rem, 600'],
			['Padding', 'px-8 py-3 (hero: tamano="md" → px-6 py-3)'],
			['Radio', 'rounded-md (0.375rem)'],
			['Hover', '--color-accent + texto blanco'],
		],
		usos: ['Cierre de formaciones (bg-brand)', 'Hero de la home'],
		ejemplo: 'Explorar formaciones',
		tamano: 'md',
	},
	{
		variant: 'acento',
		desc: 'CTA cálido de los estados vacíos',
		specs: [
			['Fondo', '--color-accent (#c96f5a)'],
			['Texto', '--color-night · font-display, 1rem, 600'],
			['Padding', 'px-6 py-3'],
			['Radio', 'rounded-md (0.375rem)'],
			['Hover', '--color-brand + texto blanco'],
		],
		usos: ['VolverInicio variant="boton" (404, en construcción)'],
		ejemplo: 'Volver al inicio',
	},
	{
		variant: 'acento-claro',
		desc: 'Acento sobre banda de marca (hover a blanco)',
		specs: [
			['Fondo', '--color-accent'],
			['Texto', '--color-night · font-display, 1rem, 600'],
			['Padding', 'px-8 py-3'],
			['Radio', 'rounded-md (0.375rem)'],
			['Hover', 'blanco + texto --color-brand'],
		],
		usos: ['Cierre de bloques sobre bg-brand'],
		ejemplo: 'Solicitar información',
	},
	{
		variant: 'chico',
		desc: 'Botón compacto de ficha',
		specs: [
			['Fondo', '--color-brand + borde 1px --color-brand'],
			['Texto', 'blanco · 0.875rem, 600'],
			['Padding', 'px-5 py-2.5'],
			['Radio', 'rounded-md (0.375rem)'],
			['Hover', '--color-accent · sin subrayado'],
		],
		usos: ['Ficha de docente (bloque equipo)'],
		ejemplo: 'Ver perfil',
	},
	{
		variant: 'compacto',
		desc: 'CTA con ícono',
		specs: [
			['Fondo', '--color-brand'],
			['Texto', 'blanco · font-display, 0.875rem, 600, tracking-wider'],
			['Padding', 'px-6 py-2.5'],
			['Display', 'inline-flex items-center gap-2'],
			['Hover', '--color-brand-dark · sin subrayado'],
		],
		usos: ['Enlace a video de formación'],
		ejemplo: 'Ver clase abierta',
		icono: 'play',
	},
	{
		variant: 'beca',
		desc: 'CTA de beca de la home (normalizado a tokens)',
		specs: [
			['Fondo', '--color-brand-dark (#5b1133)'],
			['Texto', 'blanco · 1rem, 800, uppercase, leading-none'],
			['Padding', 'px-8 py-4'],
			['Radio', '3px'],
			['Hover / foco', '--color-brand (antes #65002a)'],
			['Motion', 'motion-reduce:transition-none'],
		],
		usos: ['Home · carrusel de formaciones'],
		ejemplo: 'Postulate para una beca',
		nota: 'Único cambio visual del paso 1: hover/foco pasó de #65002a a --color-brand para responder al editor de paleta. El fondo #5b1133 es idéntico al token --color-brand-dark.',
	},
	{
		variant: 'link',
		desc: 'Enlace de texto con flecha',
		specs: [
			['Fondo', 'ninguno'],
			['Texto', '--color-brand · 0.875rem, 600'],
			['Padding', '0'],
			['Ícono', '← decorativo (aria-hidden)'],
			['Hover', '--color-accent · sin subrayado'],
		],
		usos: ['VolverInicio (biblioteca, textos, legales)', 'Estados vacíos'],
		ejemplo: 'Volver al inicio',
		prefijo: '←',
	},
];
