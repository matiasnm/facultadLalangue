const toggle = document.getElementById('menu-toggle');
const panel = document.getElementById('mobile-menu');

toggle.addEventListener('click', () => {
	const isOpen = panel.classList.toggle('hidden');
	toggle.setAttribute('aria-expanded', String(!isOpen));
	toggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
});

// Modo overlay (home): transparente sobre el hero, fondo blanco al scrollear.
const overlayHeader = document.querySelector<HTMLElement>('header.header-overlay');
if (overlayHeader) {
	const updateOverlay = () => {
		overlayHeader.classList.toggle('is-scrolled', window.scrollY > 8);
	};
	updateOverlay();
	window.addEventListener('scroll', updateOverlay, { passive: true });
}
