export interface BlogArticle {
	n: number;
	tagKey: string;
	titleKey: string;
	previewKey: string;
	fullKey: string;
	image: {
		src: string;
		width: number;
		height: number;
	};
	alt: string;
}

/**
 * Contenido estático de respaldo para "Cultura Zapatera".
 * Las claves se traducen desde site-content.ts; el HTML ya nace completo,
 * así que la sección nunca depende de que el Google Sheet responda.
 */
export const blogArticles: BlogArticle[] = [
	{
		n: 1,
		tagKey: 'blog-tag-1',
		titleKey: 'blog-h-1',
		previewKey: 'blog-p-1',
		fullKey: 'blog-full-1',
		image: { src: '/img/gallery-1-480.webp', width: 480, height: 360 },
		alt: 'Taller de marroquinería y calzado en León',
	},
	{
		n: 2,
		tagKey: 'blog-tag-2',
		titleKey: 'blog-h-2',
		previewKey: 'blog-p-2',
		fullKey: 'blog-full-2',
		image: { src: '/img/tour-1-480.webp', width: 480, height: 360 },
		alt: 'Proceso artesanal de fabricación de calzado de piel',
	},
	{
		n: 3,
		tagKey: 'blog-tag-3',
		titleKey: 'blog-h-3',
		previewKey: 'blog-p-3',
		fullKey: 'blog-full-3',
		image: { src: '/img/gallery-6-480.webp', width: 480, height: 360 },
		alt: 'Sombreros y tradiciones de Guanajuato',
	},
	{
		n: 4,
		tagKey: 'blog-tag-4',
		titleKey: 'blog-h-4',
		previewKey: 'blog-p-4',
		fullKey: 'blog-full-4',
		image: { src: '/img/tour-2-480.webp', width: 480, height: 412 },
		alt: 'Cebadina tradicional de León servida en la plaza',
	},
	{
		n: 5,
		tagKey: 'blog-tag-5',
		titleKey: 'blog-h-5',
		previewKey: 'blog-p-5',
		fullKey: 'blog-full-5',
		image: { src: '/img/gallery-4-480.webp', width: 480, height: 360 },
		alt: 'Feria Estatal de León y tradiciones zapateras',
	},
	{
		n: 6,
		tagKey: 'blog-tag-6',
		titleKey: 'blog-h-6',
		previewKey: 'blog-p-6',
		fullKey: 'blog-full-6',
		image: { src: '/img/gallery-12-480.webp', width: 480, height: 360 },
		alt: 'Diseño contemporáneo de marroquinería leonesa',
	},
];
