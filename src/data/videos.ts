import { videoImages, type LocalImage } from './local-images';

export interface VideoItem {
	id: string;
	titleKey: string;
	tagKey: string;
	href: string;
	image: LocalImage;
}

/**
 * Los 8 videos reales de PiCaSo Tours. Se renderizan en el servidor aunque el
 * Google Sheet no responda (o responda tarde): el componente reemplaza cada ID
 * por `video-url-1..8` (o `video-id-1..8`) cuando el Sheet sí los entrega.
 */
const ids = [
	't5g6vgx4N-k',
	'zgn3PxpEWZY',
	'kJrbJ3U6BkI',
	'N1sUPNqQMFQ',
	'CY45SyblVIY',
	'gIkzqL90n8M',
	'Rr-TvlykWlM',
	'UPHAJLKBrIA',
];

export const videos: VideoItem[] = ids.map((id, index) => {
	const n = index + 1;
	const image: LocalImage = videoImages[id] ?? videoImages['t5g6vgx4N-k'];

	return {
		id,
		titleKey: `video-title-${n}`,
		tagKey: `video-tag-${n}`,
		href: `https://www.youtube.com/watch?v=${id}`,
		image,
	};
});
