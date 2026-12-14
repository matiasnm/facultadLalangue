const root = document.querySelector<HTMLDialogElement>('[data-persona-root]');
if (root) {
	const titulo = root.querySelector<HTMLElement>('[data-persona-titulo]')!;
	const nombre = root.querySelector<HTMLElement>('[data-persona-nombre]')!;
	const avatar = root.querySelector<HTMLElement>('[data-persona-avatar]')!;
	const bio = root.querySelector<HTMLElement>('[data-persona-bio]')!;
	const sinBio = root.querySelector<HTMLElement>('[data-persona-sinbio]')!;
	const sociales = root.querySelector<HTMLElement>('[data-persona-sociales]')!;
	const closeBtn = root.querySelector<HTMLButtonElement>('[data-persona-close]')!;
	let ultimaCard: HTMLElement | null = null;
	let previousOverflow = '';

	const abrir = (card: HTMLElement) => {
		avatar.replaceChildren();
		if (card.dataset.personaFoto) {
			const img = document.createElement('img');
			img.src = card.dataset.personaFoto;
			img.alt = '';
			avatar.append(img);
		} else avatar.textContent = card.dataset.personaSiglas || '—';
		nombre.textContent = card.dataset.personaNombre || '';
		titulo.textContent = card.dataset.personaTitulo || '';
		titulo.hidden = !titulo.textContent;
		let paragraphs: unknown = [];
		let links: Record<string, string> = {};
		try { paragraphs = JSON.parse(card.dataset.personaBio || '[]'); } catch { /* Empty bio fallback. */ }
		try { links = JSON.parse(card.dataset.personaSociales || '{}') || {}; } catch { /* No social links. */ }
		const parrafos = (Array.isArray(paragraphs) ? paragraphs : [paragraphs]).filter((p): p is string => typeof p === 'string' && Boolean(p.trim()));
		// Plantel biographies are compiled by Astro from the Markdown body.
		const template = card.parentElement?.querySelector<HTMLTemplateElement>('[data-persona-bio-template]');
		if (template) {
			bio.replaceChildren(template.content.cloneNode(true));
			sinBio.hidden = Boolean(bio.textContent?.trim() || bio.querySelector('img, video, audio, hr'));
		} else {
			// Other profile cards still provide plain-text paragraph arrays.
			bio.replaceChildren(...parrafos.map((text) => {
				const p = document.createElement('p');
				p.textContent = text;
				return p;
			}));
			sinBio.hidden = parrafos.length > 0;
		}
		let visibleLinks = 0;
		sociales.querySelectorAll<HTMLAnchorElement>('[data-persona-red]').forEach((anchor) => {
			const url = links[anchor.dataset.personaRed!];
			let valid = false;
			try { valid = ['https:', 'http:'].includes(new URL(url).protocol); } catch { /* Missing or invalid URL. */ }
			anchor.hidden = !valid;
			anchor.removeAttribute('href');
			if (valid) {
				anchor.href = url;
				anchor.setAttribute('aria-label', `${anchor.title} de ${nombre.textContent} (abre en otra pestaña)`);
				visibleLinks++;
			}
		});
		sociales.hidden = visibleLinks === 0;
		ultimaCard = card;
		previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		root.showModal();
		root.scrollTop = 0;
		closeBtn.focus();
	};
	document.querySelectorAll<HTMLElement>('[data-persona-card]').forEach((card) => card.addEventListener('click', () => abrir(card)));
	closeBtn.addEventListener('click', () => root.close());
	root.addEventListener('click', (event) => {
		if (event.target !== root) return;
		const rect = root.getBoundingClientRect();
		if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) root.close();
	});
	root.addEventListener('close', () => {
		document.body.style.overflow = previousOverflow;
		ultimaCard?.focus({ preventScroll: true });
		ultimaCard = null;
	});
}
