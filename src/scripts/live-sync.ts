import type { NormalizedTour, TourFicha } from '../data/tours';
import type { NormalizedCertification } from '../data/certifications';
import type { NormalizedTestimonial } from '../data/testimonials';
import { normalizeGallery, type GalleryItem } from '../utils/gallery';
import { formatDriveImageUrl, formatDrivePdfUrl } from '../utils/drive';

/**
 * Sincronización en vivo con el Google Sheet.
 *
 * La página ya llega renderizada desde el servidor (sin estados de carga). Este
 * script, después del evento `load`, pide la misma información al Apps Script en
 * segundo plano y actualiza el DOM si el cliente cambió textos, tours o fotos.
 * Así los cambios se ven sin volver a desplegar en Vercel.
 */

interface LiveSyncConfig {
	url?: string;
	/** Slug de la experiencia, solo en las fichas de detalle. */
	slug?: string;
}

interface PicasoWindow extends Window {
	__PICASO_DATA__?: {
		translations: Record<string, any> | null;
		tours: NormalizedTour[] | null;
		gallery: GalleryItem[] | null;
		certifications: NormalizedCertification[] | null;
		testimonials: NormalizedTestimonial[] | null;
		syncedAt: string;
	};
	__PICASO_APPLY_TRANSLATIONS__?: (
		sheetTranslations: Record<string, any>,
	) => Record<string, any> | undefined;
	__PICASO_OBSERVE_REVEAL__?: (elements: Element[]) => void;
}

const win = window as PicasoWindow;
const LANGS = ['es', 'en', 'fr', 'jp'] as const;

function readConfig(): LiveSyncConfig {
	const el = document.getElementById('picaso-live-sync');
	if (!el?.textContent) return {};
	try {
		return JSON.parse(el.textContent) as LiveSyncConfig;
	} catch {
		return {};
	}
}

/** Guarda las cuatro traducciones en atributos `data-es/en/fr/jp`. */
function setLocalized(
	el: Element | null,
	text?: { es?: string; en?: string; fr?: string; jp?: string },
): void {
	if (!el) return;
	for (const lang of LANGS) {
		const value = text?.[lang];
		if (value) el.setAttribute(`data-${lang}`, value);
		else el.removeAttribute(`data-${lang}`);
	}
}

function createTourImage(tour: NormalizedTour): HTMLImageElement | null {
	if (!tour.imagen) return null;
	const img = document.createElement('img');
	img.setAttribute('data-tour-image', '');
	img.src = tour.imagen.src;
	img.alt = tour.titulo.es || 'PiCaSo Tours';
	img.width = tour.imagen.width || 1200;
	img.height = tour.imagen.height || 800;
	img.loading = 'lazy';
	img.decoding = 'async';
	img.referrerPolicy = 'no-referrer';
	img.className =
		'absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700';
	return img;
}

function createTourPlaceholder(): HTMLElement {
	const placeholder = document.createElement('div');
	placeholder.setAttribute('data-tour-image-placeholder', '');
	placeholder.className =
		'absolute inset-0 flex items-center justify-center text-[#5C4033] font-serif italic font-bold';
	placeholder.textContent = 'Tour PiCaSo';
	return placeholder;
}

/** Registra los nodos nuevos en el observador de entrada de la página. */
function observeReveal(elements: Element[]): void {
	if (elements.length === 0) return;
	if (typeof win.__PICASO_OBSERVE_REVEAL__ === 'function') {
		win.__PICASO_OBSERVE_REVEAL__(elements);
		return;
	}
	for (const el of elements) el.classList.add('is-visible');
}

function updateTourCard(card: HTMLElement, tour: NormalizedTour): void {
	card.setAttribute('data-tour-id', String(tour.id));
	card.setAttribute('data-tour-slug', tour.slug ?? '');

	const title = card.querySelector<HTMLAnchorElement>('[data-tour-title]');
	if (title) {
		setLocalized(title, tour.titulo);
		title.textContent = tour.titulo.es;
		if (tour.slug) {
			title.href = `/experiencias/${tour.slug}`;
			title.removeAttribute('target');
			title.removeAttribute('rel');
		} else {
			title.href = tour.waLink;
			title.target = '_blank';
			title.rel = 'noopener noreferrer';
		}
	}

	const desc = card.querySelector('[data-tour-desc]');
	if (desc) {
		setLocalized(desc, tour.descripcion);
		desc.textContent = tour.descripcion.es;
	}

	const duration = card.querySelector<HTMLElement>('[data-tour-duration]');
	if (duration) {
		duration.hidden = !tour.duracion;
		const text = duration.querySelector('[data-tour-duration-text]');
		if (text) text.textContent = tour.duracion;
	}

	const badge = card.querySelector<HTMLElement>('[data-tour-badge]');
	if (badge) {
		badge.hidden = !tour.etiqueta;
		setLocalized(badge, tour.etiqueta);
		badge.textContent = tour.etiqueta?.es ?? '';
	}

	const detail = card.querySelector<HTMLAnchorElement>('[data-tour-detail]');
	if (detail) {
		detail.hidden = !tour.slug;
		if (tour.slug) detail.href = `/experiencias/${tour.slug}`;
	}

	const pdf = card.querySelector<HTMLAnchorElement>('[data-tour-pdf]');
	if (pdf) {
		pdf.hidden = !tour.pdf_url;
		if (tour.pdf_url) pdf.href = tour.pdf_url;
	}

	const links = card.querySelector<HTMLElement>('[data-tour-links]');
	if (links) links.hidden = !tour.slug && !tour.pdf_url;

	const price = card.querySelector<HTMLElement>('[data-tour-price]');
	if (price) price.hidden = !tour.precio;
	const priceValue = card.querySelector('[data-tour-price-value]');
	if (priceValue) priceValue.textContent = tour.precio;

	const book = card.querySelector<HTMLAnchorElement>('[data-tour-book]');
	if (book) book.href = tour.waLink || 'https://wa.me/524771668537';

	const media = card.querySelector<HTMLElement>('[data-tour-media]');
	if (media) {
		const current = media.querySelector<HTMLImageElement>('[data-tour-image]');
		const placeholder = media.querySelector('[data-tour-image-placeholder]');
		if (tour.imagen) {
			placeholder?.remove();
			if (current) {
				if (current.getAttribute('src') !== tour.imagen.src) current.src = tour.imagen.src;
				current.alt = tour.titulo.es || 'PiCaSo Tours';
				current.width = tour.imagen.width || 1200;
				current.height = tour.imagen.height || 800;
			} else {
				const image = createTourImage(tour);
				if (image) media.prepend(image);
			}
		} else if (current) {
			current.remove();
			if (!placeholder) media.prepend(createTourPlaceholder());
		}
	}
}

function renderTours(tours: NormalizedTour[]): void {
	const grid = document.querySelector<HTMLElement>('[data-tours-grid]');
	if (!grid) return;

	const ids = new Set(tours.map((tour) => String(tour.id)));
	grid.querySelectorAll<HTMLElement>('[data-tour-id]').forEach((card) => {
		if (!ids.has(card.getAttribute('data-tour-id') ?? '')) card.remove();
	});

	const created: Element[] = [];
	for (const tour of tours) {
		let card = grid.querySelector<HTMLElement>(`[data-tour-id="${tour.id}"]`);
		if (!card) {
			const prototype = grid.querySelector<HTMLElement>('[data-tour-id]');
			if (!prototype) continue;
			card = prototype.cloneNode(true) as HTMLElement;
			card.style.setProperty('--reveal-delay', '0ms');
			created.push(card);
		}
		updateTourCard(card, tour);
		grid.append(card);
	}

	observeReveal(created);
}

function renderGallery(items: GalleryItem[]): void {
	const grid = document.querySelector<HTMLElement>('[data-gallery-grid]');
	if (!grid) return;

	const fragment = document.createDocumentFragment();

	items.forEach((item, index) => {
		const button = document.createElement('button');
		button.type = 'button';
		button.setAttribute(
			'aria-label',
			`Ampliar foto de galería: ${item.titulo.es || `Foto ${index + 1} de PiCaSo Tours`}`,
		);
		button.style.setProperty('--reveal-delay', `${(index % 4) * 100}ms`);
		button.setAttribute('data-gallery-id', item.id);
		button.className = `gallery-item group relative block w-full h-full rounded-2xl md:rounded-3xl overflow-hidden shadow-lg cursor-zoom-in text-left reveal-on-scroll ${item.spans}`;

		const image = document.createElement('img');
		image.src = item.img;
		image.alt = item.titulo.es || `Foto ${index + 1} de la galería de PiCaSo Tours`;
		image.width = item.imgWidth || 1200;
		image.height = item.imgHeight || 800;
		image.loading = 'lazy';
		image.decoding = 'async';
		image.referrerPolicy = 'no-referrer';
		image.className =
			'absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700';

		const overlay = document.createElement('span');
		overlay.className =
			'absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent flex flex-col justify-end p-3 md:p-5';

		if (item.tag.es) {
			const tag = document.createElement('span');
			tag.className =
				'gallery-tag block text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#D4A373] mb-0.5';
			setLocalized(tag, item.tag);
			tag.textContent = item.tag.es;
			overlay.append(tag);
		}

		if (item.titulo.es) {
			const title = document.createElement('span');
			title.className = `gallery-title block text-white font-serif font-bold leading-tight ${
				item.big ? 'text-xl md:text-3xl' : 'text-sm md:text-lg'
			}`;
			setLocalized(title, item.titulo);
			title.textContent = item.titulo.es;
			overlay.append(title);
		}

		button.append(image, overlay);
		fragment.append(button);
	});

	grid.replaceChildren(fragment);
	observeReveal([...grid.querySelectorAll('.gallery-item')]);
}

function setHeroSource(image: HTMLImageElement, tour: NormalizedTour): void {
	if (!tour.imagen) return;
	image.src = tour.imagen.src;
	image.alt = tour.titulo.es || 'PiCaSo Tours';

	if (tour.imagen.width > 0 && /\.webp$/i.test(tour.imagen.src)) {
		const base = tour.imagen.src.replace(/\.webp$/i, '');
		image.srcset = `${base}-640.webp 640w, ${tour.imagen.src} ${tour.imagen.width}w`;
		image.sizes = '(min-width: 1200px) 1088px, 100vw';
		image.width = tour.imagen.width;
		image.height = tour.imagen.height;
	} else {
		image.removeAttribute('srcset');
		image.removeAttribute('sizes');
		image.removeAttribute('width');
		image.removeAttribute('height');
	}
}

function renderTourGallery(images: string[], tourTitle: string): void {
	const section = document.querySelector<HTMLElement>('[data-tour-gallery-section]');
	const list = document.querySelector<HTMLElement>('[data-tour-gallery-list]');
	if (!section || !list) return;

	section.hidden = images.length === 0;
	const fragment = document.createDocumentFragment();

	images.forEach((src, index) => {
		const item = document.createElement('li');
		item.className = 'mb-4 w-full break-inside-avoid';

		const button = document.createElement('button');
		button.type = 'button';
		button.className =
			'tour-gallery-item group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#D4A373]/70 bg-[#EED9C4] text-left shadow-md transition-shadow duration-300 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94438]';

		const image = document.createElement('img');
		image.src = src;
		image.alt = `${tourTitle} — ${index + 1}`;
		image.loading = 'lazy';
		image.decoding = 'async';
		image.referrerPolicy = 'no-referrer';
		image.className =
			'block h-auto min-h-[140px] w-full bg-[#EED9C4] transition-transform duration-500 group-hover:scale-[1.02]';

		const shade = document.createElement('span');
		shade.className =
			'absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100';
		shade.setAttribute('aria-hidden', 'true');

		const zoom = document.createElement('span');
		zoom.className =
			'absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#3D2C1E] opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100';
		zoom.setAttribute('aria-hidden', 'true');
		zoom.innerHTML =
			'<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';

		const srOnly = document.createElement('span');
		srOnly.className = 'sr-only';
		const zoomText = document.createElement('span');
		zoomText.setAttribute('data-i18n', 'tour-gallery-zoom');
		zoomText.textContent = 'Ampliar foto';
		srOnly.append(zoomText, document.createTextNode(` — ${tourTitle} ${index + 1}`));

		button.append(image, shade, zoom, srOnly);
		item.append(button);
		fragment.append(item);
	});

	list.replaceChildren(fragment);
}

function renderTourFichas(fichas: TourFicha[]): void {
	const section = document.querySelector<HTMLElement>('[data-detail-fichas-section]');
	const grid = document.querySelector<HTMLElement>('[data-detail-fichas-grid]');
	if (!section || !grid) return;

	section.hidden = fichas.length === 0;
	if (fichas.length === 0) return;

	const singleFicha = fichas.length === 1;
	grid.className = `grid gap-3 ${singleFicha ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`;

	const fragment = document.createDocumentFragment();
	const downloadSvg =
		'<svg class="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/></svg>';

	for (const ficha of fichas) {
		const link = document.createElement('a');
		link.href = ficha.href;
		link.target = '_blank';
		link.rel = 'noopener noreferrer';
		link.style.backgroundColor = 'var(--bg-color)';
		link.className =
			'group flex flex-col gap-1 rounded-2xl border border-[#D4A373] px-5 py-4 hover:border-[#A94438] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94438]';

		if (singleFicha) {
			const action = document.createElement('span');
			action.className =
				'inline-flex items-center gap-2 text-sm font-bold text-[#A94438]';
			action.setAttribute('data-i18n', 'exp-download');
			action.innerHTML = `Descargar la ficha técnica ${downloadSvg}`;
			link.append(action);
		} else {
			const title = document.createElement('span');
			title.className = 'text-sm font-bold leading-snug';
			title.style.color = 'var(--text-color)';
			setLocalized(title, ficha.label);
			title.textContent = ficha.label.es;

			const action = document.createElement('span');
			action.className =
				'inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A94438]';
			action.setAttribute('data-i18n', 'exp-download');
			action.innerHTML = `Descargar la ficha técnica ${downloadSvg}`;

			link.append(title, action);
		}

		fragment.append(link);
	}

	grid.replaceChildren(fragment);
}

function updateTourDetail(tours: NormalizedTour[], slug: string): void {
	if (!slug) return;
	const tour = tours.find((item) => item.slug === slug);
	if (!tour) return;

	const duration = document.querySelector<HTMLElement>('[data-detail-duration]');
	if (duration) {
		duration.hidden = !tour.duracion;
		const text = duration.querySelector('[data-detail-duration-text]');
		if (text) text.textContent = tour.duracion;
	}

	const durationSide = document.querySelector('[data-detail-duration-side]');
	if (durationSide) {
		const value = durationSide.querySelector('[data-detail-duration-side-value]');
		const pending = durationSide.querySelector('[data-i18n="exp-duration-tbd"]');
		if (value) value.textContent = tour.duracion;
		if (pending) pending.toggleAttribute('hidden', Boolean(tour.duracion));
	}

	const badge = document.querySelector('[data-detail-badge]');
	if (badge) {
		setLocalized(badge, tour.etiqueta);
		badge.textContent = tour.etiqueta?.es ?? '';
	}

	for (const selector of ['[data-detail-price]', '[data-detail-price-mobile]']) {
		const price = document.querySelector(selector);
		if (!price) continue;
		const value = price.querySelector('[data-detail-price-value], [data-detail-price-mobile-value]');
		const quote = price.querySelector('[data-i18n="exp-price-quote"]');
		if (value) value.textContent = tour.precio;
		if (quote) quote.toggleAttribute('hidden', Boolean(tour.precio));
	}

	const pdf = document.querySelector<HTMLAnchorElement>('[data-detail-pdf]');
	if (pdf) {
		pdf.hidden = !tour.pdf_url;
		if (tour.pdf_url) pdf.href = tour.pdf_url;
	}

	renderTourFichas(tour.fichas);

	document.querySelectorAll<HTMLAnchorElement>('[data-detail-wa], [data-detail-wa-mobile]').forEach((link) => {
		link.href = tour.waLink;
	});

	const hero = document.querySelector<HTMLImageElement>('[data-detail-hero]');
	if (tour.imagen && hero) {
		setHeroSource(hero, tour);
	} else if (tour.imagen) {
		const placeholder = document.querySelector('[data-detail-hero-placeholder]');
		if (placeholder) {
			const image = document.createElement('img');
			image.setAttribute('data-detail-hero', '');
			image.loading = 'eager';
			image.fetchPriority = 'high';
			image.className = 'absolute inset-0 w-full h-full object-cover';
			setHeroSource(image, tour);
			placeholder.replaceWith(image);
		}
	}

	renderTourGallery(tour.galeria, tour.titulo.es);
}

/** Lee una celda `Textos` venga como texto plano o como objeto localizado. */
function readLocalizedValue(value: unknown): string {
	if (typeof value === 'string') return value.trim();
	if (isRecord(value)) return String(value.es ?? '').trim();
	return '';
}

/**
 * Imágenes de los artículos del blog (`blog-img-1..6`).
 * Se normaliza el enlace de Drive como en galería/tours y, si la celda está
 * vacía o no es válida, se restaura la imagen local de `src/assets`.
 */
function updateBlogImages(sheetTranslations: Record<string, any> | undefined): void {
	document.querySelectorAll<HTMLImageElement>('img[data-i18n-img]').forEach((img) => {
		const key = img.dataset.i18nImg;
		const fallback = img.dataset.imgFallback;
		const rawUrl = key ? readLocalizedValue(sheetTranslations?.[key]) : '';
		const nextUrl = formatDriveImageUrl(rawUrl) ?? fallback;
		if (nextUrl && img.getAttribute('src') !== nextUrl) {
			img.referrerPolicy = 'no-referrer';
			img.src = nextUrl;
		}
	});
}

/**
 * Crédito de desarrollo del pie (`footer-dev-text` / `footer-dev-url`).
 * Es opcional: si la celda de `Textos` llega vacía, el enlace se oculta.
 */
function updateDevCredit(sheetTranslations: Record<string, any> | undefined): void {
	const link = document.querySelector<HTMLAnchorElement>('#footer-dev-credit');
	if (!link) return;

	const credit = sheetTranslations?.['footer-dev-text'];
	if (typeof credit === 'string' || isRecord(credit)) {
		const values = typeof credit === 'string' ? [credit] : LANGS.map((lang) => credit[lang]);
		const hasText = values.some((value) => String(value ?? '').trim() !== '');
		link.hidden = !hasText;
	}

	const url = sheetTranslations?.['footer-dev-url'];
	if (typeof url === 'string' || isRecord(url)) {
		const href = typeof url === 'string' ? url.trim() : String(url.es ?? '').trim();
		if (href) link.href = href;
	}
}

const LEGAL_DOCS = {
	privacy: { footerId: 'footer-privacy-link', page: '/aviso-de-privacidad' },
	terms: { footerId: 'footer-terms-link', page: '/terminos-de-reserva' },
} as const;

/**
 * Enlaces legales del pie (`legal-privacy-url` / `legal-terms-url`).
 * Un enlace de Drive se convierte a su vista previa `/preview`; si la celda
 * está vacía o no es un enlace válido, se conserva la página local.
 */
function updateLegalLinks(sheetTranslations: Record<string, any> | undefined): void {
	if (!sheetTranslations) return;

	(Object.keys(LEGAL_DOCS) as Array<keyof typeof LEGAL_DOCS>).forEach((doc) => {
		const { footerId, page } = LEGAL_DOCS[doc];
		const link = document.getElementById(footerId) as HTMLAnchorElement | null;
		if (!link) return;

		const preview = formatDrivePdfUrl(
			readLocalizedValue(sheetTranslations[`legal-${doc}-url`]),
		);
		const href = preview ?? page;
		if (link.getAttribute('href') !== href) link.setAttribute('href', href);

		if (preview) {
			link.setAttribute('target', '_blank');
			link.setAttribute('rel', 'noopener noreferrer');
		} else {
			link.removeAttribute('target');
			link.removeAttribute('rel');
		}
	});
}

/**
 * Contenido de las páginas legales: vista previa del PDF si hay enlace de
 * Drive/PDF, texto enriquecido si hay `legal-*-content`, o el texto/PDF local
 * de respaldo. Solo actúa en las páginas que tengan estos paneles.
 */
function updateLegalDocuments(sheetTranslations: Record<string, any> | undefined): void {
	if (!sheetTranslations) return;

	(Object.keys(LEGAL_DOCS) as Array<keyof typeof LEGAL_DOCS>).forEach((doc) => {
		const viewer = document.querySelector<HTMLElement>(`[data-legal-viewer="${doc}"]`);
		const contentEl = document.querySelector<HTMLElement>(`[data-legal-content="${doc}"]`);
		const fallback = document.querySelector<HTMLElement>(`[data-legal-fallback="${doc}"]`);
		if (!viewer && !contentEl && !fallback) return;

		const preview = formatDrivePdfUrl(
			readLocalizedValue(sheetTranslations[`legal-${doc}-url`]),
		);
		const hasContent =
			readLocalizedValue(sheetTranslations[`legal-${doc}-content`]) !== '';
		const hasUrl = Boolean(preview);

		if (viewer) {
			viewer.hidden = !hasUrl;
			const frame = viewer.querySelector<HTMLIFrameElement>('[data-legal-frame]');
			if (frame) {
				if (preview) frame.src = preview;
				else frame.removeAttribute('src');
			}
			const open = viewer.querySelector<HTMLAnchorElement>('[data-legal-open]');
			if (open) open.href = preview ?? '#';
		}

		if (contentEl) contentEl.hidden = !hasContent || hasUrl;
		if (fallback) fallback.hidden = hasContent || hasUrl;
	});
}

/**
 * Extrae el ID de 11 caracteres de un enlace de YouTube
 * (`watch?v=`, `youtu.be/`, `shorts/`, `embed/`) o de un ID directo.
 */
function extractYouTubeId(value: string): string {
	const clean = value.trim();
	if (/^[A-Za-z0-9_-]{11}$/.test(clean)) return clean;
	const match = clean.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
	return match ? match[1] : '';
}

/**
 * Videos del marquee: se leen de `video-url-1..8` (enlace completo) con
 * respaldo en `video-id-1..8`. Si una clave falta o no trae un ID válido, el
 * video conserva el ID con el que ya se renderizó.
 */
function updateVideos(sheetTranslations: Record<string, any> | undefined): void {
	if (!sheetTranslations) return;

	document.querySelectorAll<HTMLElement>('[data-video-slot]').forEach((card) => {
		const slot = Number(card.dataset.videoSlot);
		if (!slot) return;

		const fromUrl = extractYouTubeId(
			readLocalizedValue(sheetTranslations[`video-url-${slot}`]),
		);
		const fromId = extractYouTubeId(
			readLocalizedValue(sheetTranslations[`video-id-${slot}`]),
		);
		const id = fromUrl || fromId;
		if (!id || card.dataset.videoId === id) return;

		card.setAttribute('data-video-id', id);

		const link = card.querySelector<HTMLAnchorElement>('a[href*="youtube.com/watch"]');
		if (link) link.href = `https://www.youtube.com/watch?v=${id}`;

		const image = card.querySelector<HTMLImageElement>('img[data-video-id]');
		if (image) {
			image.setAttribute('data-video-id', id);
			image.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
		}
	});
}

const CERT_PILL_CLASS =
	'cert-pill group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-[#D4A373]/60 transition-colors hover:border-[#A94438] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94438]';

const CERT_MEDAL_PATHS = [
	'M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
	'm8.5 13.5-1.7 6.2 5.2-2.6 5.2 2.6-1.7-6.2',
];

const CERT_LINK_PATHS = ['M14 3h7v7', 'M21 3 10 14', 'M21 14v7H3V3h7'];

/** Icono SVG mínimo (medalla o enlace externo) para las pastillas. */
function createCertIcon(paths: string[], className: string): SVGSVGElement {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	svg.setAttribute('class', className);
	svg.setAttribute('fill', 'none');
	svg.setAttribute('stroke', 'currentColor');
	svg.setAttribute('stroke-width', '2');
	svg.setAttribute('stroke-linecap', 'round');
	svg.setAttribute('stroke-linejoin', 'round');
	svg.setAttribute('viewBox', '0 0 24 24');
	svg.setAttribute('aria-hidden', 'true');
	for (const d of paths) {
		const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
		path.setAttribute('d', d);
		svg.append(path);
	}
	return svg;
}

/** Vuelve a pintar la sección `Certificaciones` y la oculta si queda vacía. */
function renderCertifications(items: NormalizedCertification[]): void {
	const section = document.querySelector<HTMLElement>('[data-certifications-section]');
	const grid = section?.querySelector<HTMLElement>('[data-certifications-grid]');
	if (!section || !grid) return;

	section.hidden = items.length === 0;
	if (items.length === 0) {
		grid.replaceChildren();
		return;
	}

	const fragment = document.createDocumentFragment();

	items.forEach((item) => {
		const pill = document.createElement(item.pdfUrl ? 'a' : 'div');
		pill.setAttribute('data-certification-id', item.id);
		pill.className = CERT_PILL_CLASS;
		pill.style.setProperty('background-color', 'var(--card-bg)');
		if (item.pdfUrl) {
			pill.setAttribute('href', item.pdfUrl);
			pill.setAttribute('target', '_blank');
			pill.setAttribute('rel', 'noopener noreferrer');
		}

		if (item.imagen) {
			const image = document.createElement('img');
			image.src = item.imagen.src;
			image.alt = '';
			image.loading = 'lazy';
			image.decoding = 'async';
			image.referrerPolicy = 'no-referrer';
			image.className = 'w-5 h-5 md:w-6 md:h-6 object-contain shrink-0 rounded-sm';
			pill.append(image);
		} else {
			pill.append(
				createCertIcon(CERT_MEDAL_PATHS, 'w-5 h-5 md:w-6 md:h-6 shrink-0 text-[#A94438]'),
			);
		}

		const title = document.createElement('span');
		title.className = 'text-sm font-semibold transition-colors group-hover:text-[#A94438]';
		title.style.color = 'var(--text-color)';
		setLocalized(title, item.titulo);
		title.textContent = item.titulo.es;
		pill.append(title);

		if (item.pdfUrl) {
			pill.append(
				createCertIcon(
					CERT_LINK_PATHS,
					'w-3.5 h-3.5 shrink-0 text-[#A94438] opacity-60',
				),
			);
		}

		fragment.append(pill);
	});

	grid.replaceChildren(fragment);
}

const STAR_PATH =
	'M12 2.5 15 8l6 .9-4.4 4.3 1 6.1L12 16.5 6.4 19.3l1-6.1L3 8.9 9 8l3-5.5Z';

/** Reescribe el grid de testimonios verificados con la pestaña `Testimonios`. */
function renderTestimonials(items: NormalizedTestimonial[]): void {
	const grid = document.querySelector<HTMLElement>('[data-testimonials-grid]');
	if (!grid || items.length === 0) return;

	const fragment = document.createDocumentFragment();

	items.forEach((review, index) => {
		const figure = document.createElement('figure');
		figure.setAttribute('data-testimonial-id', review.id);
		figure.className =
			'h-full rounded-3xl border border-[#D4A373] shadow-md p-6 reveal-on-scroll';
		figure.style.setProperty('background-color', 'var(--card-bg)');
		figure.style.setProperty('--reveal-delay', `${(index % 3) * 100}ms`);

		const stars = document.createElement('div');
		stars.className = 'flex gap-0.5 mb-4';
		stars.setAttribute('role', 'img');
		stars.setAttribute('aria-label', `${review.calificacion} de 5 estrellas`);
		for (let star = 1; star <= 5; star += 1) {
			const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
			icon.setAttribute(
				'class',
				`w-4 h-4 ${star <= review.calificacion ? 'text-[#A94438]' : 'text-[#D4A373]/30'}`,
			);
			icon.setAttribute('fill', 'currentColor');
			icon.setAttribute('viewBox', '0 0 24 24');
			icon.setAttribute('aria-hidden', 'true');
			const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
			path.setAttribute('d', STAR_PATH);
			icon.append(path);
			stars.append(icon);
		}
		figure.append(stars);

		const quote = document.createElement('blockquote');
		quote.className = 'text-sm leading-relaxed font-light';
		quote.style.color = 'var(--subtext-color)';
		setLocalized(quote, review.texto);
		quote.textContent = review.texto.es;
		figure.append(quote);

		const caption = document.createElement('figcaption');
		caption.className = 'mt-5 pt-4 border-t border-[#D4A373]/50 text-xs';

		const name = document.createElement('span');
		name.className = 'block font-bold font-serif text-base';
		name.style.color = 'var(--text-color)';
		name.setAttribute('data-review-field', 'nombre');
		name.textContent = review.nombre;
		if (review.nombre) name.setAttribute('data-es', review.nombre);
		caption.append(name);

		if (review.ciudad) {
			const city = document.createElement('span');
			city.className = 'block';
			city.style.color = 'var(--subtext-color)';
			city.setAttribute('data-review-field', 'ciudad');
			city.setAttribute('data-es', review.ciudad);
			city.textContent = review.ciudad;
			caption.append(city);
		}

		if (review.tour) {
			const tour = document.createElement('span');
			tour.className = 'block mt-1 font-semibold text-[#A94438]';
			tour.setAttribute('data-review-field', 'tour');
			tour.setAttribute('data-es', review.tour);
			tour.textContent = review.tour;
			caption.append(tour);
		}

		figure.append(caption);
		fragment.append(figure);
	});

	grid.replaceChildren(fragment);
	observeReveal([...grid.querySelectorAll('figure')]);
}

function applyTranslations(sheetTranslations: Record<string, any> | undefined) {
	if (!sheetTranslations) return undefined;
	if (typeof win.__PICASO_APPLY_TRANSLATIONS__ === 'function') {
		return win.__PICASO_APPLY_TRANSLATIONS__(sheetTranslations);
	}
	return sheetTranslations;
}

function isRecord(value: unknown): value is Record<string, any> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Primera pestaña del JSON que llegue como arreglo. */
function firstArray(data: Record<string, any>, names: string[]): Record<string, any>[] {
	for (const name of names) {
		if (Array.isArray(data[name])) return data[name];
	}
	return [];
}

async function syncWithSheet(): Promise<void> {
	const config = readConfig();
	const rawUrl = config.url?.trim();
	if (!rawUrl) return;

	let endpoint: URL;
	try {
		endpoint = new URL(rawUrl, window.location.href);
	} catch {
		console.warn('[PiCaSo] La URL del Google Sheet no es válida.');
		return;
	}

	endpoint.searchParams.set('t', String(Date.now()));

	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 8000);

	try {
		const response = await fetch(endpoint.toString(), {
			cache: 'no-store',
			signal: controller.signal,
			headers: { Accept: 'application/json' },
			mode: 'cors',
		});

		if (!response.ok) {
			let detail = '';
			try {
				const body = (await response.json()) as { error?: string };
				detail = body?.error ?? '';
			} catch {
				// La respuesta de error no siempre es JSON.
			}

			if (response.status === 401 || response.status === 403) {
				console.warn(
					`[PiCaSo] Google Sheets rechazó la lectura (${response.status}). Revisa que el Apps Script esté publicado con acceso "Cualquier persona".`,
				);
			} else {
				console.warn(
					`[PiCaSo] No se pudo sincronizar con Google Sheets (${response.status})${detail ? `: ${detail}` : '.'}`,
				);
			}
			return;
		}

		let data: Record<string, any>;
		try {
			data = await response.json();
		} catch {
			console.warn('[PiCaSo] La respuesta de Google Sheets no es JSON válido.');
			return;
		}

		const sheetTranslations = isRecord(data.translations) ? data.translations : undefined;
		const sheetTours = Array.isArray(data.tours) ? data.tours : [];
		const sheetGallery = Array.isArray(data.gallery) ? data.gallery : [];
		const sheetCertifications = firstArray(data, [
			'certifications',
			'certificaciones',
			'certificates',
		]);
		const sheetTestimonials = firstArray(data, ['testimonials', 'testimonios']);

		let tours: NormalizedTour[] | undefined;
		const needsTours = Boolean(document.querySelector('[data-tours-grid]')) || Boolean(config.slug);
		if (sheetTours.length > 0 && needsTours) {
			const { buildTours } = await import('../data/tours');
			tours = buildTours(sheetTours);
			renderTours(tours);
			updateTourDetail(tours, config.slug ?? '');
		}

		let gallery: GalleryItem[] | undefined;
		if (sheetGallery.length > 0) {
			const items = normalizeGallery(sheetGallery);
			if (items.length > 0) {
				gallery = items;
				renderGallery(items);
			}
		}

		let certifications: NormalizedCertification[] | undefined;
		if (sheetCertifications.length > 0) {
			const { buildCertifications } = await import('../data/certifications');
			const items = buildCertifications(sheetCertifications);
			certifications = items;
			renderCertifications(items);
		}

		let testimonials: NormalizedTestimonial[] | undefined;
		if (sheetTestimonials.length > 0) {
			const { buildTestimonials } = await import('../data/testimonials');
			const items = buildTestimonials(sheetTestimonials);
			testimonials = items;
			renderTestimonials(items);
		}

		const mergedTranslations = applyTranslations(
			sheetTranslations && Object.keys(sheetTranslations).length > 0
				? sheetTranslations
				: undefined,
		);

		updateBlogImages(mergedTranslations ?? sheetTranslations);
		updateDevCredit(mergedTranslations ?? sheetTranslations);
		updateVideos(mergedTranslations ?? sheetTranslations);
		updateLegalLinks(mergedTranslations ?? sheetTranslations);
		updateLegalDocuments(mergedTranslations ?? sheetTranslations);

		win.__PICASO_DATA__ = {
			translations: mergedTranslations ?? sheetTranslations ?? null,
			tours: tours ?? null,
			gallery: gallery ?? null,
			certifications: certifications ?? null,
			testimonials: testimonials ?? null,
			syncedAt: new Date().toISOString(),
		};

		console.info('[PiCaSo] Contenido sincronizado con Google Sheets.', {
			tours: tours?.length ?? 0,
			gallery: gallery?.length ?? 0,
			certifications: certifications?.length ?? 0,
			testimonials: testimonials?.length ?? 0,
			translations: sheetTranslations ? Object.keys(sheetTranslations).length : 0,
		});
	} catch (error) {
		if ((error as Error)?.name === 'AbortError') return;
		console.warn(
			'[PiCaSo] No se pudo sincronizar con Google Sheets. Revisa la conexión y los permisos del Apps Script.',
			error,
		);
	} finally {
		clearTimeout(timeout);
	}
}

function start(): void {
	if ('requestIdleCallback' in window) {
		(window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void })
			.requestIdleCallback(() => void syncWithSheet(), { timeout: 2500 });
	} else {
		setTimeout(() => void syncWithSheet(), 1200);
	}
}

if (document.readyState === 'complete') start();
else window.addEventListener('load', start, { once: true });