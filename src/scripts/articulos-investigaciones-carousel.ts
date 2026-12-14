import Swiper from 'swiper';
import { A11y, Keyboard, Navigation } from 'swiper/modules';

class ArticulosInvestigacionesCarousel extends HTMLElement {
	private swiper?: Swiper;
	private events?: AbortController;

	connectedCallback() {
		if (this.swiper) return;
		const carousel = this.querySelector<HTMLElement>('.articles-swiper');
		const previous = this.querySelector<HTMLButtonElement>('[data-prev]');
		const next = this.querySelector<HTMLButtonElement>('[data-next]');
		const controls = this.querySelector<HTMLElement>('.carousel-controls');
		const progress = this.querySelector<HTMLElement>('.progress-track');
		if (!carousel || !previous || !next || !controls || !progress) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const updateProgress = (swiper: Swiper) => {
			// Include the initially visible cards in the progress, as on the reference.
			const total = swiper.snapGrid.length;
			const value = total <= 1 ? 1 : (swiper.snapIndex + 1) / total;
			progress.style.setProperty('--article-progress', String(value));
			progress.setAttribute('aria-valuenow', String(Math.round(value * 100)));
		};

		this.swiper = new Swiper(carousel, {
			modules: [A11y, Keyboard, Navigation],
			slidesPerView: 1.1,
			spaceBetween: 16,
			speed: reducedMotion.matches ? 0 : 400,
			watchOverflow: true,
			grabCursor: true,
			breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
			keyboard: { enabled: true, onlyInViewport: true },
			navigation: { prevEl: previous, nextEl: next, addIcons: false },
			a11y: {
				prevSlideMessage: 'Artículos anteriores',
				nextSlideMessage: 'Artículos siguientes',
				containerRoleDescriptionMessage: 'carrusel',
				itemRoleDescriptionMessage: 'diapositiva',
				slideLabelMessage: '{{index}} de {{slidesLength}}',
			},
			on: { init: updateProgress, slideChange: updateProgress, resize: updateProgress, snapGridLengthChange: updateProgress },
		});
		controls.hidden = false;
		this.events = new AbortController();
		reducedMotion.addEventListener('change', (event) => {
			if (this.swiper) this.swiper.params.speed = event.matches ? 0 : 400;
		}, { signal: this.events.signal });
	}

	disconnectedCallback() {
		this.events?.abort();
		this.swiper?.destroy(true, true);
		this.swiper = undefined;
		const controls = this.querySelector<HTMLElement>('.carousel-controls');
		if (controls) controls.hidden = true;
	}
}
if (!customElements.get('articulos-investigaciones-v1')) {
	customElements.define('articulos-investigaciones-v1', ArticulosInvestigacionesCarousel);
}
