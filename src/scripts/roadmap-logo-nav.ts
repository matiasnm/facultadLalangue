const NAV_KEY = 'lalangue-logo-nav';
// Hay dos sets de botones (sección Isotipo y sección Navbar), todos
// con data-logo-nav-btn; se actualizan en bloque.
const btns = (v) => Array.from(document.querySelectorAll(`[data-logo-nav-btn="${v}"]`));
const setLogoNav = (v) => {
	// data-logo-nav en <html> es lo que el CSS usa para mostrar
	// el Isotipo o la Bandera (ver global.css). El Layout lo aplica
	// a todas las páginas al cargar; acá lo forzamos en vivo.
	document.documentElement.dataset.logoNav = v;
	try {
		localStorage.setItem(NAV_KEY, v);
	} catch (e) {
		/* ignorar */
	}
	['isotipo', 'bandera'].forEach((k) => {
		const on = k === v;
		btns(k).forEach((b) => {
			b.setAttribute('aria-pressed', String(on));
			b.classList.toggle('border-brand', on);
			b.classList.toggle('bg-brand', on);
			b.classList.toggle('text-white', on);
			b.classList.toggle('border-divider', !on);
			b.classList.toggle('bg-white', !on);
			b.classList.toggle('text-ink', !on);
		});
	});
};
document.querySelectorAll('[data-logo-nav-btn]').forEach((b) => {
	b.addEventListener('click', () => setLogoNav(b.dataset.logoNavBtn));
});
let navInit = 'isotipo';
try {
	if (localStorage.getItem(NAV_KEY) === 'bandera') navInit = 'bandera';
} catch (e) {
	/* ignorar */
}
setLogoNav(navInit);

const LOGO_KEY = 'lalangue-logo-h';
const range = document.getElementById('logo-h-range');
const number = document.getElementById('logo-h-number');
const setLogoH = (v) => {
	document.documentElement.style.setProperty('--logo-h', String(v));
	// La vista previa del navbar de esta misma sección también lo toma
	// (heredan --logo-h de :root).
	try {
		localStorage.setItem(LOGO_KEY, String(v));
	} catch (e) {
		/* ignorar */
	}
};
if (range && number) {
	const sync = (v) => {
		range.value = v;
		number.value = v;
		setLogoH(v);
	};
	// Valor inicial: 11 (default) o el guardado.
	let init = 11;
	try {
		const stored = parseInt(localStorage.getItem(LOGO_KEY) || '', 10);
		if (Number.isFinite(stored) && stored >= 8 && stored <= 24) init = stored;
	} catch (e) {
		/* ignorar */
	}
	sync(init);
	range.addEventListener('input', () => sync(range.value));
	number.addEventListener('change', () => sync(number.value));
}
