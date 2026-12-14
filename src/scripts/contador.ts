const contadores = Array.from(document.querySelectorAll<HTMLElement>('[data-contador]'));

const texto = (el: HTMLElement, n: number) => {
	const pre = el.dataset.contadorPrefijo ?? '';
	const suf = el.dataset.contadorSufijo ?? '';
	let num = String(n);
	// Separador de miles como jquery-numerator (regex estándar).
	const delim = el.dataset.delimiter;
	if (delim) num = num.replace(/\B(?=(\d{3})+(?!\d))/g, delim);
	el.textContent = pre + num + suf;
};

const animar = (el: HTMLElement) => {
	const desde = parseInt(el.dataset.fromValue || '0', 10);
	const hasta = parseInt(el.dataset.toValue ?? '0', 10);
	const dur = parseInt(el.dataset.duration || '2000', 10);
	// Easing "swing" de jQuery — el que usa jquery-numerator / Elementor.
	const swing = (p: number) => 0.5 - Math.cos(p * Math.PI) / 2;
	const inicio = performance.now();
	const paso = (ahora: number) => {
		const p = Math.min((ahora - inicio) / dur, 1);
		texto(el, Math.round(desde + (hasta - desde) * swing(p)));
		if (p < 1) requestAnimationFrame(paso);
	};
	texto(el, desde);
	requestAnimationFrame(paso);
};

if (!('IntersectionObserver' in window)) {
	// Sin IO: valor final directo, sin animación.
	contadores.forEach((el) => texto(el, parseInt(el.dataset.toValue ?? '0', 10)));
} else {
	// Igual que el original: threshold 0 (cualquier píxel visible),
	// sin rootMargin, y una sola vez.
	const io = new IntersectionObserver(
		(entradas) => {
			for (const e of entradas) {
				if (e.isIntersecting) {
					animar(e.target as HTMLElement);
					io.unobserve(e.target);
				}
			}
		},
		{ threshold: 0 },
	);
	contadores.forEach((el) => io.observe(el));
}
