import { paletas, defaultTokens } from '../data/paletas';

const boot = () => {
	// ── Estado compartido: lectura/escritura de la paleta ──────────
	const { KEY } = window.__LALANGUE_PALETA;
	const DEFAULTS = defaultTokens;
	const PALETAS = paletas;

	const $ = (id) => document.getElementById(id);
	const readState = () => {
		try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; }
	};
	const writeState = (s) => {
		try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignorar */ }
	};
	const applyTokens = (state) => {
		for (const [k, v] of Object.entries(state)) {
			if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) {
				document.documentElement.style.setProperty(`--color-${k}`, v);
			}
		}
	};
	// Tema activo = la paleta cuyo `brand` Y `accent` coinciden
	// con lo guardado (varias clásicas comparten la marca vino). Con
	// estado vacío se compara contra defaultTokens: así el tema
	// default (terracota) aparece como activo. Ajustes manuales → null.
	const findActive = (state) =>
		PALETAS.find(
			(p) =>
				p.tokens['brand'] === (state['brand'] || DEFAULTS['brand']) &&
				p.tokens['accent'] === (state['accent'] || DEFAULTS['accent']),
		) || null;

	// ── Tarjetas de temas ──────────────────────────────────────────
	const grid = $('roadmap-palette-grid');
	const swatchChip = (hex, nombre) => {
		const chip = document.createElement('span');
		chip.title = `${nombre} ${hex}`;
		chip.className = 'h-7 w-7 rounded-full shadow-[inset_0_0_0_1px_rgba(20,20,26,0.12)]';
		chip.style.background = hex;
		return chip;
	};
	const card = (p, isActive) => {
		const el = document.createElement('button');
		el.type = 'button';
		el.className =
			'group flex flex-col rounded-xl border p-4 text-left transition-all ' +
			(isActive
				? 'border-brand bg-brand/10 shadow-[0_0_0_1px_var(--color-brand)]'
				: 'border-divider bg-white hover:border-brand/40 hover:shadow-md');
		const head = document.createElement('div');
		head.className = 'flex items-center justify-between gap-2';
		const name = document.createElement('span');
		name.className = 'text-sm font-semibold text-ink-strong';
		name.textContent = p.nombre;
		head.appendChild(name);
		if (isActive) {
			const tag = document.createElement('span');
			tag.className =
				'rounded-full bg-brand px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white';
			tag.textContent = 'Activa';
			head.appendChild(tag);
		}
		el.appendChild(head);
		const desc = document.createElement('p');
		desc.className = 'mt-1 text-[0.6875rem] leading-relaxed text-ink/70';
		desc.textContent = p.desc;
		el.appendChild(desc);
		const chips = document.createElement('div');
		chips.className = 'mt-3 flex items-center gap-1.5';
		p.swatches.forEach((s) => chips.appendChild(swatchChip(s.hex, s.nombre)));
		el.appendChild(chips);
		const hex = document.createElement('p');
		hex.className = 'mt-2 truncate font-mono text-[0.625rem] text-muted';
		hex.textContent = p.swatches.map((s) => s.hex).join(' · ');
		el.appendChild(hex);
		el.addEventListener('click', () => applyPalette(p));
		return el;
	};
	const renderCards = () => {
		const active = findActive(readState());
		grid.replaceChildren(
			...PALETAS.map((p) => card(p, active !== null && active.id === p.id)),
		);
	};

	// ── Aplicar / restaurar ────────────────────────────────────────
	const applyPalette = (p) => {
		// El fondo se elige aparte (sección "Color de fondo"): la
		// paleta no lo impone. Por legibilidad el fondo se mantiene
		// siempre en blancos próximos al blanco puro (los marfiles
		// de las duplas solo aparecen como swatches, no como fondo).
		const curBg = readState()['background'] || DEFAULTS['background'];
		const state = { ...DEFAULTS, ...p.tokens, background: curBg };
		writeState(state);
		applyTokens(state);
		syncAll();
	};
	const resetPalette = () => {
		try { localStorage.removeItem(KEY); } catch (e) { /* ignorar */ }
		applyTokens(DEFAULTS);
		syncAll();
	};

	// ── Inputs por token (ajuste fino) ─────────────────────────────
	const inputs = Array.from(document.querySelectorAll('[data-palette-token]'));
	const syncInputs = () => {
		const saved = readState();
		inputs.forEach((el) => {
			const t = el.dataset.paletteToken;
			el.value = saved[t] || DEFAULTS[t];
		});
	};
	inputs.forEach((el) => {
		const t = el.dataset.paletteToken;
		el.addEventListener('input', () => {
			document.documentElement.style.setProperty(`--color-${t}`, el.value);
		});
		el.addEventListener('change', () => {
			const s = readState();
			s[t] = el.value;
			writeState(s);
			// al ajustar a mano, el tema deja de estar "activo".
			// El isotipo es independiente: lo controla el dropdown
			// "Paleta para el isotipo" de su propia sección.
			renderCards();
		});
	});

	// ── Isotipo: colores propios, independientes de la paleta ──────────
	// Elección guardada en 'lalangue-iso': { pal, c1, c2, c3 }.
	//   - pal: una de las 7 paletas (dropdown "Paleta para el
	//     isotipo"); default 'actual' (renombrada "Original"),
	//     los colores de siempre del logo.
	//   - c1/c2/c3: hex literal por slot (marca, acento, índigo);
	//     pueden diferir de los de la paleta (override).
	// Los dos selectores (paleta del sitio vs paleta del isotipo)
	// son INDEPENDIENTES: cambiar el tema no toca los colores del
	// isotipo, y viceversa. Sin modo "seguir al tema".
	const isoSelects = Array.from(document.querySelectorAll('[data-iso-slot]'));
	const isoPalSel = document.querySelector('[data-iso-palette]');
	const isoSlotToken = { c1: 'brand', c2: 'accent', c3: 'indigo' };
	const readIso = () => {
		try { return JSON.parse(localStorage.getItem('lalangue-iso') || 'null') || {}; }
		catch (e) { return {}; }
	};
	const writeIso = (iso) => {
		try { localStorage.setItem('lalangue-iso', JSON.stringify(iso)); }
		catch (e) { /* ignorar */ }
	};
	// Fuente de logos para el isotipo según la paleta elegida.
	// Sin paleta válida → la Original (default del isotipo).
	const isoSource = (iso) => {
		const p =
			PALETAS.find((x) => x.id === iso.pal) ||
			PALETAS.find((x) => x.id === 'actual');
		return {
			logos: p.logos,
			brand: p.tokens['brand'],
			accent: p.tokens['accent'],
			indigo: p.tokens['indigo'],
		};
	};
	// Repinta :root (todo el sitio: header, navbar, footer) y el
	// preview de esta sección con los hex elegidos en los selects.
	const applyIsoFromSelects = () => {
		const iso = readIso();
		isoSelects.forEach((sel) => {
			const slot = sel.dataset.isoSlot;
			document.querySelectorAll('#isotipo-live .isotipo').forEach((el) => {
				el.style.setProperty(`--iso-${slot}`, sel.value);
			});
			iso[slot] = sel.value;
		});
		writeIso(iso);
		['c1', 'c2', 'c3'].forEach((slot) => {
			document.documentElement.style.setProperty(`--iso-${slot}`, iso[slot]);
		});
	};
	const syncIsoSelects = () => {
		const iso = readIso();
		// Default del isotipo: la paleta Original.
		if (!PALETAS.some((p) => p.id === iso.pal)) iso.pal = 'actual';
		const src = isoSource(iso);
		isoSelects.forEach((sel) => {
			const slot = sel.dataset.isoSlot;
			const t = isoSlotToken[slot];
			const opts = [...src.logos];
			// Elección persistida (hex propio) o el token de la
			// paleta. Si el hex no está entre los logos, se agrega
			// como "Personalizado" para poder seleccionarlo de nuevo.
			let cur = src[t];
			if (iso[slot] && iso[slot] !== src[t]) {
				cur = iso[slot];
			}
			if (!opts.some((o) => o.hex === cur)) {
				opts.unshift({ hex: cur, nombre: 'Personalizado' });
			}
			sel.replaceChildren(
				...opts.map((o) => {
					const opt = document.createElement('option');
					opt.value = o.hex;
					opt.textContent = `${o.hex} — ${o.nombre}`;
					if (o.hex === cur) opt.selected = true;
					return opt;
				}),
			);
			iso[slot] = sel.value;
		});
		writeIso(iso);
		applyIsoFromSelects();
	};
	// Dropdown "Paleta para el isotipo": las 7 paletas directo.
	const syncIsoPalSel = () => {
		if (!isoPalSel) return;
		const iso = readIso();
		const cur = PALETAS.some((p) => p.id === iso.pal) ? iso.pal : 'actual';
		isoPalSel.replaceChildren(
			...PALETAS.map((p) => {
				const o = document.createElement('option');
				o.value = p.id;
				o.textContent = p.nombre;
				if (p.id === cur) o.selected = true;
				return o;
			}),
		);
	};
	// Al elegir una paleta para el isotipo: carga sus logos en los
	// selects y usa su marca/acento/índigo (siempre independiente
	// del tema del sitio).
	if (isoPalSel) {
		isoPalSel.addEventListener('change', () => {
			const iso = readIso();
			iso.pal = isoPalSel.value;
			const src = isoSource(iso);
			iso.c1 = src.brand;
			iso.c2 = src.accent;
			iso.c3 = src.indigo;
			writeIso(iso);
			syncIsoSelects();
		});
	}
	isoSelects.forEach((sel) => {
		sel.addEventListener('change', applyIsoFromSelects);
	});

	// ── Fondo: opciones por paleta activa ─────────────────────────
	const bgSelect = $('bg-picker');
	const bgPreview = $('bg-preview');
	const applyBg = (hex, persist = true) => {
		document.documentElement.style.setProperty('--color-background', hex);
		if (bgPreview) bgPreview.style.backgroundColor = hex;
		if (persist) {
			const s = readState();
			s['background'] = hex;
			writeState(s);
		}
	};
	const syncBg = () => {
		if (!bgSelect) return;
		const cur = readState()['background'] || DEFAULTS['background'];
		bgSelect.replaceChildren(
			...FONDO_WHITES.map((o) => {
				const opt = document.createElement('option');
				opt.value = o.hex;
				opt.textContent = o.nombre;
				if (o.hex === cur) opt.selected = true;
				return opt;
			}),
		);
		applyBg(bgSelect.value, false);
	};
	if (bgSelect) {
		bgSelect.addEventListener('change', () => applyBg(bgSelect.value));
	}

	// ── Sección "Paleta de colores": swatches del tema activo ──────
	const deck = $('palette-deck');
	const deckName = $('palette-deck-name');
	const deckDesc = $('palette-deck-desc');
	const swatchCard = (s) => {
		const el = document.createElement('div');
		el.className =
			'relative flex h-[104px] w-[112px] flex-col items-center justify-end rounded-[10px] p-2 text-center text-[11px] text-white';
		el.style.background = s.hex;
		const hexEl = document.createElement('span');
		hexEl.className = 'font-mono';
		hexEl.textContent = s.hex;
		const nameEl = document.createElement('span');
		nameEl.className = 'mt-0.5 text-[10px] opacity-80';
		nameEl.textContent = s.nombre;
		el.appendChild(hexEl);
		el.appendChild(nameEl);
		return el;
	};
	const renderDeck = () => {
		const active = findActive(readState());
		if (deckName) {
			deckName.textContent = active
				? `${active.nombre} (tema activo)`
				: 'Colores oficiales (tema default)';
		}
		if (deckDesc) {
			deckDesc.textContent = active
				? active.desc
				: 'Colores actuales (sin tema): ajustes manuales sobre los tokens del editor superior.';
		}
		if (deck) {
			deck.replaceChildren(
				...(active ? active.swatches : DEFAULTS_SWATCHES).map(swatchCard),
			);
		}
	};

	// ── Sincronización completa ────────────────────────────────────
	const syncAll = () => {
		syncInputs();
		renderCards();
		syncBg();
		syncIsoPalSel();
		syncIsoSelects();
		renderDeck();
	};

	// Blancos de fondo FIJOS, independientes de la paleta: el fondo
	// se elige por legibilidad y se mantiene cerca del blanco puro.
	const FONDO_WHITES = [
		{ hex: '#ffffff', nombre: 'Blanco puro' },
		{ hex: '#faf8f6', nombre: 'Humo cálido' },
		{ hex: '#f7f6f8', nombre: 'Humo neutro' },
		{ hex: '#f5f4f6', nombre: 'Perla fría' },
		{ hex: '#f6f1f2', nombre: 'Vaina clara' },
	];
	const DEFAULTS_SWATCHES = [
		{ hex: '#8c1c3f', nombre: 'Vino' },
		{ hex: '#5b1133', nombre: 'Vino profundo' },
		{ hex: '#c96f5a', nombre: 'Terracota' },
		{ hex: '#45426d', nombre: 'Índigo' },
		{ hex: '#f6f5f4', nombre: 'Humo cálido' },
		{ hex: '#756a64', nombre: 'Taupe' },
	];

	$('palette-reset').addEventListener('click', resetPalette);

	// Inicialización: se corre sobre DOMContentLoaded porque las
	// secciones de Isotipo y Color de fondo van más abajo en el
	// HTML (los selects se llenan ahí, y este script se ejecuta
	// durante el parseo, antes de que existan).
	syncAll();
};
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', boot);
} else {
	boot();
}
