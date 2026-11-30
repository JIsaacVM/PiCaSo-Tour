import { videoImages, type LocalImage } from './local-images';

export interface VideoItem {
	id: string;
	titleKey: string;
	tagKey: string;
	href: string;
	image: LocalImage;
}

const ids = [
	't5g6vgx4N-k',
	'a6XiLD1tTQw',
	'AFqWovRMle4',
	'a6XiLD1tTQw',
	'AFqWovRMle4',
	'a6XiLD1tTQw',
];

/** Videos de respaldo: se renderizan en el servidor aunque el Sheet no responda. */
export const videos: VideoItem[] = ids.map((id, index) => {
	const n = index + 1;
	const image: LocalImage = videoImages[id] ?? videoImages.AFqWovRMle4;

	return {
		id,
		titleKey: `video-title-${n}`,
		tagKey: `video-tag-${n}`,
		href: `https://www.youtube.com/watch?v=${id}`,
		image,
	};
});
