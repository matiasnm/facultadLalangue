const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const raiz = document.querySelector<HTMLElement>('[data-carrusel-vivos]');
if (raiz) {
	const track = raiz.querySelector<HTMLElement>('[data-track]');
	const dots = Array.from(raiz.querySelectorAll<HTMLButtonElement>('[data-dot]'));
	const cards = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-card]')) : [];

	if (track && cards.length > 0) {
		const n = cards.length / 3; // cantidad real de videos
		let indice = n; // arranca en la primera card de la copia central

		// Centra la card `i` sin animación (para el salto invisible).
		const centrarInstante = (i: number) => {
			const card = cards[i];
			if (!card) return;
			track.scrollLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
		};

		const centrar = (i: number) => {
			const card = cards[i];
			if (!card) return;
			const objetivo = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
			track.scrollTo({ left: Math.max(0, objetivo), behavior: 'smooth' });
		};

		// Pinta el puntito activo (índice dentro de la lista real).
		const pintarDots = () => {
			const activo = ((indice % n) + n) % n;
			dots.forEach((d, i) => {
				const on = i === activo;
				d.classList.toggle('bg-brand', on);
				d.classList.toggle('bg-divider', !on);
				if (on) d.setAttribute('aria-current', 'true');
				else d.removeAttribute('aria-current');
			});
		};

		// Normaliza el índice a la copia central cuando se cruza un extremo.
		const normalizar = () => {
			if (indice >= 2 * n) {
				indice -= n;
				centrarInstante(indice);
			} else if (indice < n) {
				indice += n;
				centrarInstante(indice);
			}
			pintarDots();
		};

		const ir = (dir: number) => {
			indice += dir;
			centrar(indice);
			pintarDots();
			// Deja terminar la animación antes de reubicar si cruzó el borde.
			window.setTimeout(normalizar, 450);
		};

		// Click en un puntito: salta a ese video (dentro de la copia central
		// más cercana al índice actual).
		dots.forEach((d) =>
			d.addEventListener('click', () => {
				const destino = Number(d.dataset.index);
				indice = n + destino;
				centrar(indice);
				pintarDots();
				window.setTimeout(normalizar, 450);
			}),
		);

		let timer = 0;
		const stop = () => window.clearInterval(timer);
		const start = () => {
			stop();
			if (reduceMotion) return;
			timer = window.setInterval(() => ir(1), 4000);
		};
		raiz.addEventListener('mouseenter', stop);
		raiz.addEventListener('mouseleave', start);
		raiz.addEventListener('focusin', stop);
		raiz.addEventListener('focusout', start);

		// Estado inicial: primera card real centrada, sin animación.
		requestAnimationFrame(() => {
			centrarInstante(indice);
			pintarDots();
			start();
		});
	}
}
