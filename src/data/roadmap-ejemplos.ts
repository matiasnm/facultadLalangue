import { dirigidoA, stats, beneficios, carruselLogos, admision, articula, facultad, metodologia, profesores, modulos, certificacion, componentes, LOGO_FACULTAD, ESLOGAN_FACULTAD, MODALIDAD_A } from './componentes';

export const dirigidoAEjemplo = dirigidoA(
	{
		titulo: 'Es para ti si:',
		items: [
			'[Placeholder] Sos un profesional con formación previa.',
			'[Placeholder] Atendés o querés consolidar una práctica clínica.',
			'[Placeholder] Te interesa expandir tu práctica internacional.',
		],
	},
	{
		titulo: 'No es para ti si:',
		items: [
			'[Placeholder] Buscás cursos rápidos.',
			'[Placeholder] Esperás recetas cerradas.',
		],
	},
	{
		texto: '**Amplía tu recorrido** según tu interés clínico o teórico. *(placeholder)*',
		boton: { etiqueta: 'Beca 60% para profesionales', href: '#precios' },
	},
);

export const beneficiosEjemplo = beneficios(
	[
		{
			titulo: 'Cinco módulos optativos',
			subtitulo: 'A elección de cualquier formación.',
			descripcion:
				'Módulos opcionales extras a elección de cualquier formación de la Facultad.',
			precio: '€495',
		},
		{
			titulo: 'Taller «Interpretación de sueños»',
			subtitulo: 'Por Mariela Molina · 4 clases.',
			descripcion: 'Análisis de sueños: clínica, deseo e interpretación.',
			precio: '€47',
		},
		{
			titulo: 'Videoteca Clínica Completa',
			subtitulo: 'Acceso ilimitado durante todo el programa.',
			descripcion: 'Clases, cursos y material exclusivo para alumnos, siempre disponible.',
			precio: '€171',
		},
		{
			titulo: 'Inscripción Bonificada',
			subtitulo: 'Sin costo de entrada.',
			descripcion: 'El costo de inscripción queda completamente bonificado al ingresar.',
			precio: '€150',
		},
		{
			titulo: 'Perfil en TimeToBetter',
			subtitulo: '6 meses gratuitos · Validación Lalangue.',
			descripcion:
				'Si no obtenés tu primer consultante en ese período, la bonificación se extiende hasta lograrlo.',
			precio: '€200',
		},
		{
			titulo: 'Grupos de Supervisión y Estudio',
			subtitulo: 'Exclusivos para alumnos.',
			descripcion:
				'Lecturas y referencias clínicas de formación psicoanalítica contemporánea.',
			precio: '€300',
		},
	],
	3,
);

export const carruselLogosEjemplo = carruselLogos([
	{ src: '/instituciones_asociadas/time_to_better.webp', alt: 'Time to Better', href: 'https://timetobetter.com/' },
	{
		src: '/instituciones_asociadas/efpp.webp',
		alt: 'E-Faculté de Psychologie et Psychoanalyse',
		href: 'https://efpp.org/',
	},
	{
		src: '/instituciones_asociadas/association_psychanalystes_europeens.webp',
		alt: 'Association des Psychanalystes Européens',
		href: 'https://www.ape-psychanalyse.com/',
	},
	{ src: '/instituciones_asociadas/discurso_freudiano.webp', alt: 'Discurso Freudiano', href: 'https://www.discursofreudiano.com/' },
	{
		src: '/instituciones_asociadas/federation_education_europe.webp',
		alt: 'Federation for Education in Europe — Fédération Européenne des Écoles',
		href: 'https://www.fede.education/ecoles/esage-paris/',
	},
	{ src: '/instituciones_asociadas/raices_editorial.webp', alt: 'Raíces Editorial', href: 'https://raicesredasistencial.com/' },
	{ src: '/instituciones_asociadas/psysos.webp', alt: 'PsySOS', href: 'https://psysos.org/' },
	{
		src: '/instituciones_asociadas/fede_internacional_psicologia_emergencia.webp',
		alt: 'Federación Internacional de Psicología de la Emergencia',
		href: 'https://fipe-ifep.org/',
	},
]);

export const admisionEjemplo = admision(
	'/admision_fondo.webp',
	'Admisión',
	[
		'Entrevista de admisión obligatoria.',
		'Entrevista gratuita.',
		'Orientación para regulaciones locales.',
		'Becas parciales para perfiles seleccionados.',
		'Se evalúa el recorrido, la disponibilidad y el deseo de formación.',
	],
	'Matrícula anual',
	[
		'€3990 → €1596 (-60%)',
		'25% adicional OFF en 1 pago',
		'€1197',
		'+ Planes de financiación',
	],
	'El ingreso se realiza mediante una Entrevista de Orientación y Admisión con la Dirección Académica.',
);

export const insercionEjemplo = stats({
	filas: [
		{ region: 'América del sur', pct: '51%' },
		{ region: 'América del norte', pct: '35%' },
		{ region: 'Centroamérica', pct: '10%' },
		{ region: 'Europa', pct: '10%' },
		{ region: 'África y Asia', pct: '1%' },
	],
	frases: [
		'77 millones de personas de habla hispana en el mundo buscan activamente terapia o ayuda psicológica profesional.',
		'La mayoría de psicólogos recién recibidos no tienen pacientes durante los primeros dos años.',
		'Y más del 70% ejerce solo de manera local.',
	],
	referencia:
		'**Referencia:** Estudios de inserción laboral del *COP (2021)* y el APA Early Career Report (2022) … — texto real en INSERCION-ESTADISTICAS.',
});

export const articulaEjemplo = articula(
	'La Diplomatura Internacional en Subjetividad Digital, IA y nuevas formas de sufrimiento online articula:',
	[
		'Comprensión psicológica de la subjetividad digital.',
		'Análisis del impacto de algoritmos y plataformas en la identidad.',
		'Estudio de nuevas formas de sufrimiento online.',
		'Herramientas para comprender daño algorítmico y dependencia digital.',
		'Análisis crítico de cultura digital y economía de la atención.',
		'Perspectivas interdisciplinarias para investigación e intervención.',
	],
);

export const facultadEjemplo = facultad(
	LOGO_FACULTAD,
	ESLOGAN_FACULTAD,
	[
		'El psicoanálisis no se transmite como un conjunto de herramientas ni como un **saber estandarizado**.',
		'**Se construye en el tiempo**, en la lectura rigurosa, en la práctica clínica y en el trabajo con otros.',
		'**Facultad Lalangue** escucha los *murmullos de la época* y transmite el psicoanálisis como práctica viva y ética, trazando puentes desde los cuales emerge un nuevo modelo educativo sin fronteras.',
	],
);

export const metodologiaEjemplo = metodologia('Metodología', MODALIDAD_A);

export const profesoresEjemplo = profesores('Profesores del máster', [
	{ foto: '/conocenos/marta_gerez_ambertin.webp', nombre: 'Dra. Marta Gerez Ambertín' },
	{ foto: '/conocenos/juan_manuel_martinez.webp', nombre: 'Lic. Juan Manuel Martínez' },
	{ foto: '/conocenos/lara_lizenberg.webp', nombre: 'Lic. Lara Lizenberg' },
	{ foto: '/conocenos/silvia_kargodorian.webp', nombre: 'Lic. Silvia Kargodorian' },
	{ foto: '/conocenos/veronica_molina_gerstner.webp', nombre: 'Lic. Verónica Gerstner' },
	{ foto: '/conocenos/lucas_vazquez_topssian.webp', nombre: 'Lic. Lucas Vázquez Topssian' },
]);

export const modulosEjemplo = modulos(
	'Módulos de Clases',
	[
		{ foto: '/modulos_clases/modulo1_el_inconsciente_y_sus_precursores.webp', nombre: 'Módulo 1 | El inconsciente y sus precursores' },
		{ foto: '/modulos_clases/modulo2_el_nudo_y_los_tres_registros.webp', nombre: 'Módulo 2 | El nudo y los tres registros' },
		{ foto: '/modulos_clases/modulo3_escuela_inglesa.webp', nombre: 'Módulo 3 | Escuela Inglesa' },
		{ foto: '/modulos_clases/modulo4_la_subjetividad_en_tiempos_de_algoritmos.webp', nombre: 'Módulo 4 | La subjetividad en tiempos de algoritmos' },
		{ foto: '/modulos_clases/modulo5_psicopatologia_del_diagnostico_diferencial.webp', nombre: 'Módulo 5 | Psicopatología del diagnóstico diferencial' },
	],
	'Más de 100 clases, encuentros y grupos de estudio por distinguidos **[profesores](#profesores)** de *Universidad de Buenos Aires, Universidad Católica Argentina, Universidad de Granada, Universidad de Aconcagua* y otras grandes instituciones.',
	{
		etiqueta: 'Programa académico',
		href: 'https://drive.google.com/file/d/15PtWksUp4L22bBNRbNxmXZMOUyZsh4KE/view?usp=sharing',
	},
);

export const certificacionEjemplo = certificacion(
	'Certificación',
	'La **Facultad Internacional de Psicología y Psicoanálisis Lalangue** es una institución francesa reconocida como organismo de formación profesionalizante por la *DREETS (Gobierno Francés)*, avalada por la *Asociación de Psicoanalistas Europeos (APE)* y la *Federación Europea de Escuelas (FEDE)*, orientada a la práctica clínica real, al trabajo en comunidad y a la inserción en redes profesionales internacionales.',
	[
		'Certificación internacional con reconocimiento académico y clínico.',
		'El ejercicio profesional depende de la normativa vigente en cada país.',
	],
	'/diplomas/master.png',
	{
		enlace: {
			etiqueta: 'Programa Académico',
			href: 'https://drive.google.com/file/d/15PtWksUp4L22bBNRbNxmXZMOUyZsh4KE/view?usp=sharing',
		},
		notaDiploma: '*Diploma de muestra.',
	},
);

export const salidaLaboralEjemplo = [
	...(componentes.find((c) => c.id === 'SALIDA-LABORAL-INTERNACIONAL')?.bloques ?? []),
];

export const planesEjemplo =
	componentes.find((c) => c.id === 'PLANES-FINANCIACION')?.bloques ?? [];

export const claseAbiertaEjemplo =
	componentes.find((c) => c.id === 'CLASE-ABIERTA')?.bloques ?? [];
