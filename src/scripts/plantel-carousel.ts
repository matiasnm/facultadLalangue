import Swiper from 'swiper';
import { A11y, Navigation } from 'swiper/modules';

class PlantelCarousel extends HTMLElement {
	private swiper?: Swiper;
	private events?: AbortController;

	connectedCallback() {
		if (this.swiper) return;
		const viewport = this.querySelector<HTMLElement>('[data-plantel-viewport]');
		const prev = this.querySelector<HTMLButtonElement>('[data-plantel-prev]');
		const next = this.querySelector<HTMLButtonElement>('[data-plantel-next]');
		if (!viewport || !prev || !next) return;

		this.events = new AbortController();
		const { signal } = this.events;
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		prev.disabled = next.disabled = false;
		this.swiper = new Swiper(viewport, {
			modules: [A11y, Navigation],
			slidesPerView: 'auto',
			// Returning focus from the modal must not realign a visible card.
			watchSlidesProgress: true,
			slidesPerGroup: 1,
			initialSlide: 0,
			centeredSlides: false,
			loop: Number(this.dataset.slideCount) > 1,
			spaceBetween: 16,
			breakpoints: {
				701: { spaceBetween: 34 },
			},
			speed: reduceMotion.matches ? 0 : 400,
			grabCursor: true,
			navigation: {
				prevEl: prev,
				nextEl: next,
				addIcons: false,
			},
			a11y: {
				prevSlideMessage: 'Docente anterior',
				nextSlideMessage: 'Docente siguiente',
				containerRoleDescriptionMessage: 'carrusel',
				itemRoleDescriptionMessage: 'diapositiva',
				slideLabelMessage: '{{index}} de {{slidesLength}}',
			},
		});
		viewport.addEventListener('keydown', (event) => {
			if (event.target !== viewport) return;
			if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
				event.preventDefault();
				if (event.key === 'ArrowLeft') this.swiper?.slidePrev();
				else this.swiper?.slideNext();
			}
		}, { signal });
		reduceMotion.addEventListener('change', (event) => {
			if (this.swiper) this.swiper.params.speed = event.matches ? 0 : 400;
		}, { signal });
	}

	disconnectedCallback() {
		this.events?.abort();
		this.swiper?.destroy(true, true);
		this.swiper = undefined;
	}
}

if (!customElements.get('plantel-carousel')) {
	customElements.define('plantel-carousel', PlantelCarousel);
}
