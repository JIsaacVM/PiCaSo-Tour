export interface LocalImage {
	src: string;
	width: number;
	height: number;
}

/** Imágenes principales de tours servidas localmente (las URLs de Facebook caducan). */
export const tourImages: Record<string, LocalImage> = {
	// Ruta PiCaSo: talleres de marroquinería y calzado.
	'1': { src: '/img/tour-1.webp', width: 1400, height: 1050 },
	// León City Tour: guacamayas y cebadinas, el cierre gastronómico del recorrido.
	'2': { src: '/img/gallery-2.webp', width: 1400, height: 1052 },
	// León Bike Tour: arquitectura emblemática del centro (Templo Expiatorio).
	'3': { src: '/img/gallery-4.webp', width: 1280, height: 960 },
	// Día de Aventura en los Panales: paisaje natural de la Sierra de Lobos.
	'4': { src: '/img/gallery-3.webp', width: 1400, height: 1204 },
	// Reconextour: paisaje abierto del parque y su entorno natural.
	'5': { src: '/img/gallery-12.webp', width: 1280, height: 960 },
};

/** Imágenes de la galería servidas localmente. */
export const galleryImages: Record<string, LocalImage> = {
	'1': { src: '/img/gallery-1.webp', width: 1400, height: 1050 },
	'2': { src: '/img/gallery-2.webp', width: 1400, height: 1052 },
	'3': { src: '/img/gallery-3.webp', width: 1400, height: 1204 },
	'4': { src: '/img/gallery-4.webp', width: 1280, height: 960 },
	'5': { src: '/img/gallery-5.webp', width: 1200, height: 1029 },
	'6': { src: '/img/gallery-6.webp', width: 1400, height: 1050 },
	'7': { src: '/img/gallery-7.webp', width: 1400, height: 1050 },
	'8': { src: '/img/gallery-8.webp', width: 1400, height: 1052 },
	'9': { src: '/img/gallery-9.webp', width: 1400, height: 1204 },
	'10': { src: '/img/gallery-10.webp', width: 1280, height: 960 },
	'11': { src: '/img/gallery-11.webp', width: 960, height: 1280 },
	'12': { src: '/img/gallery-12.webp', width: 1280, height: 960 },
};

/** Miniaturas de YouTube servidas localmente (evita dependencias externas). */
export const videoImages: Record<string, LocalImage> = {
	AFqWovRMle4: { src: '/img/video-AFqWovRMle4.webp', width: 480, height: 360 },
	a6XiLD1tTQw: { src: '/img/video-a6XiLD1tTQw.webp', width: 480, height: 360 },
	't5g6vgx4N-k': { src: '/img/video-t5g6vgx4N-k.webp', width: 480, height: 360 },
	zgn3PxpEWZY: { src: '/img/video-zgn3PxpEWZY.webp', width: 480, height: 360 },
	kJrbJ3U6BkI: { src: '/img/video-kJrbJ3U6BkI.webp', width: 480, height: 360 },
	N1sUPNqQMFQ: { src: '/img/video-N1sUPNqQMFQ.webp', width: 480, height: 360 },
	CY45SyblVIY: { src: '/img/video-CY45SyblVIY.webp', width: 480, height: 360 },
	gIkzqL90n8M: { src: '/img/video-gIkzqL90n8M.webp', width: 480, height: 360 },
	'Rr-TvlykWlM': { src: '/img/video-Rr-TvlykWlM.webp', width: 480, height: 360 },
	UPHAJLKBrIA: { src: '/img/video-UPHAJLKBrIA.webp', width: 480, height: 360 },
};

export const heroPoster: LocalImage = {
	src: '/img/video-hero.webp',
	width: 640,
	height: 360,
};

export const logoImage: LocalImage = {
	src: '/img/logo-picaso-tour.webp',
	width: 200,
	height: 200,
};

/** Devuelve una copia redimensionada ya generada en public/img. */
export function imageVariant(image: LocalImage, width: number): LocalImage {
	const base = image.src.replace(/\.webp$/, '');
	return {
		src: `${base}-${width}.webp`,
		width,
		height: Math.round((image.height * width) / image.width),
	};
}

const FALLBACK_GALLERY = galleryImages['7'];

/**
 * Prefiere la versión local de una imagen. Si llega una URL nueva de Facebook
 * que todavía no se ha descargado, usa un recurso local para no provocar 403.
 */
export function resolveLocalImage(
	raw: string,
	map: Record<string, LocalImage>,
	id: string,
	fallback: LocalImage,
): LocalImage {
	return map[id] ?? (/fbcdn\.net/.test(raw) ? fallback : { src: raw, width: 0, height: 0 });
}

export function resolveGalleryImage(raw: string, id: string): LocalImage {
	return resolveLocalImage(raw, galleryImages, id, FALLBACK_GALLERY);
}
