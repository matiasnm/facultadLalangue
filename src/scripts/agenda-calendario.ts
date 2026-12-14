const raiz = document.querySelector<HTMLElement>('[data-agenda-calendario]');
if (raiz) {
	const iframe = raiz.querySelector('iframe');
	const botones = raiz.querySelectorAll<HTMLButtonElement>('[data-vista]');
	const urls: Record<string, string | undefined> = {
		MONTH: raiz.dataset.urlMes,
		AGENDA: raiz.dataset.urlAgenda,
	};

	const activo = 'bg-brand text-white';
	const inactivo = 'bg-white text-night hover:bg-brand/5 hover:text-accent';

	const pintar = (vista: string) => {
		botones.forEach((b) => {
			const on = b.dataset.vista === vista;
			b.classList.remove(...activo.split(' '), ...inactivo.split(' '));
			b.classList.add(...(on ? activo : inactivo).split(' '));
			b.setAttribute('aria-pressed', String(on));
		});
	};

	const cambiar = (vista: string) => {
		const nueva = urls[vista];
		if (iframe && nueva) iframe.src = nueva;
		pintar(vista);
	};

	botones.forEach((b) =>
		b.addEventListener('click', () => cambiar(b.dataset.vista || 'MONTH')),
	);

	pintar('AGENDA');
}
