import Swiper from 'swiper';
import { A11y, Autoplay, Keyboard, Navigation } from 'swiper/modules';

class FormacionesCarouselN extends HTMLElement {
	private swiper?: Swiper;
	private events?: AbortController;

	connectedCallback() {
		if (this.swiper) return;
		const carousel = this.querySelector<HTMLElement>('.swiper');
		const pause = this.querySelector<HTMLButtonElement>('.formaciones-n-pause');
		const previous = this.querySelector<HTMLButtonElement>('[data-carousel-prev]');
		const next = this.querySelector<HTMLButtonElement>('[data-carousel-next]');
		if (!carousel || !pause || !previous || !next) return;
		this.events = new AbortController();
		const { signal } = this.events;
		const courseCount = Number(this.dataset.courseCount);
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let userPaused = reducedMotion.matches;
		const updatePause = () => {
			pause.setAttribute('aria-pressed', String(userPaused));
			pause.textContent = userPaused ? 'Reanudar carrusel' : 'Pausar carrusel';
		};
		this.swiper = new Swiper(carousel, {
			modules: [A11y, Autoplay, Keyboard, Navigation],
			slidesPerView: 1,
			slidesPerGroup: 1,
			centeredSlides: false,
			spaceBetween: 10,
			loop: courseCount >= 4,
			loopAdditionalSlides: 0,
			initialSlide: 0,
			speed: reducedMotion.matches ? 0 : 2000,
			grabCursor: true,

			breakpoints: {
				768: {
					slidesPerView: 2,
				},
				// Preserve the original desktop layout, including its track offsets.
				1024: {
					slidesPerView: 2,
					slidesOffsetBefore: () => window.innerWidth * 0.2,
					slidesOffsetAfter: () => window.innerWidth * 0.2,
				},
			},

			autoplay: {
				delay: 1000,
				pauseOnMouseEnter: true,
				disableOnInteraction: true,
			},

			keyboard: {
				enabled: true,
				onlyInViewport: true,
			},

			navigation: {
				prevEl: previous,
				nextEl: next,
				addIcons: false,
			},

			a11y: {
				prevSlideMessage: 'Formación anterior',
				nextSlideMessage: 'Formación siguiente',
				containerRoleDescriptionMessage: 'carrusel',
				itemRoleDescriptionMessage: 'diapositiva',
				slideLabelMessage: '',
			},
			slidesOffsetBefore: 0,
			slidesOffsetAfter: 0,

		});
		if (userPaused) this.swiper.autoplay.stop();
		updatePause();
		pause.addEventListener('click', () => {
			userPaused = !userPaused;
			if (userPaused) this.swiper?.autoplay.stop();
			else this.swiper?.autoplay.start();
			updatePause();
		}, { signal });
		carousel.addEventListener('focusin', () => this.swiper?.autoplay.stop(), { signal });
		reducedMotion.addEventListener('change', (event) => {
			userPaused = event.matches;
			if (this.swiper) {
				this.swiper.params.speed = event.matches ? 0 : 2000;
				if (userPaused) this.swiper.autoplay.stop();
			}
			updatePause();
		}, { signal });
	}

	disconnectedCallback() {
		this.events?.abort();
		this.swiper?.destroy(true, true);
		this.swiper = undefined;
	}
}

if (!customElements.get('formaciones-carousel-n')) {
	customElements.define('formaciones-carousel-n', FormacionesCarouselN);
}
