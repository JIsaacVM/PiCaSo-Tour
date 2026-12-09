import { resolveGalleryImage } from '../data/local-images';
import { formatDriveImageUrl } from './drive';

/**
 * Normaliza las filas de la pestaña `Gallery` del Google Sheet.
 *
 * La misma función la usan el render del servidor (`TourGallery.astro`) y el
 * script de sincronización del navegador, para que una foto nueva se vea igual
 * que si la página se hubiera vuelto a generar en Vercel.
 */
export interface GalleryItem {
	id: string;
	img: string;
	imgWidth: number;
	imgHeight: number;
	titulo: { es: string; en: string; fr: string; jp: string };
	tag: { es: string; en: string; fr: string; jp: string };
	/** Clases de Tailwind con el tamaño de la celda en el mosaico. */
	spans: string;
	/** Las celdas grandes llevan el título con tipografía mayor. */
	big: boolean;
}

// Normaliza encabezados del Sheet: ignora mayúsculas, acentos, espacios y guiones.
// (title_es, titulo_es, "Title ES" → todos se leen igual)
const norm = (s: string) =>
	String(s)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]/g, '');

// Tailwind solo genera clases escritas completas en el código, por eso se mapean aquí.
// Móvil: 2 columnas. Escritorio: 4 columnas.
const COL: Record<number, string> = {
	1: 'col-span-1',
	2: 'col-span-2',
	3: 'col-span-2 md:col-span-3',
	4: 'col-span-2 md:col-span-4',
};
const ROW: Record<number, string> = { 1: 'row-span-1', 2: 'row-span-2', 3: 'row-span-3' };

// Si en el Sheet NO se llenan "cols" y "rows", se reparte este patrón variado
// automáticamente: así el cliente solo agrega fotos y la galería se ve bien.
const PATTERN: [number, number][] = [
	[2, 2], [1, 1], [1, 2], [1, 1], [2, 1], [1, 1], [1, 1], [1, 2],
	[2, 1], [1, 1], [2, 2], [1, 1], [1, 2], [1, 1], [1, 1], [2, 1],
];

const toInt = (v: any) => {
	const n = parseInt(String(v ?? '').replace(/\D/g, ''), 10);
	return Number.isFinite(n) ? n : undefined;
};

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

// Convierte enlaces de Google Drive (/d/ID/..., open?id=ID) a una URL directa.
const toImageUrl = (raw: string) => formatDriveImageUrl(raw) ?? '';

export function normalizeGallery(rows: Record<string, any>[] = []): GalleryItem[] {
	const parsed = rows
		.map((row, index) => {
			const r: Record<string, any> = {};
			for (const [k, v] of Object.entries(row)) r[norm(k)] = v;

			const pick = (names: string[]) => {
				for (const n of names) if (r[n] !== undefined && r[n] !== '') return String(r[n]);
				return undefined;
			};
			const lang = (bases: string[]) => {
				const es = pick(bases.map((b) => b + 'es')) ?? '';
				return {
					es,
					en: pick(bases.map((b) => b + 'en')) ?? es,
					fr: pick(bases.map((b) => b + 'fr')) ?? es,
					jp: pick(bases.flatMap((b) => [b + 'jp', b + 'ja'])) ?? es,
				};
			};

			const id = String(r['id'] ?? index + 1);
			const rawImage = toImageUrl(pick(['imageurl', 'imagen', 'image', 'url']) ?? '');
			// Una URL nueva del Sheet manda sobre la copia local, salvo las de
			// Facebook (caducan y devuelven 403). Así el cliente puede cambiar
			// una foto existente con solo editar la hoja.
			const image =
				rawImage && !/fbcdn\.net/i.test(rawImage)
					? { src: rawImage, width: 0, height: 0 }
					: resolveGalleryImage(rawImage, id);

			return {
				id,
				img: image.src,
				imgWidth: image.width,
				imgHeight: image.height,
				titulo: lang(['title', 'titulo']),
				tag: lang(['tag', 'etiqueta']),
				cols: toInt(r['cols'] ?? r['colspan']),
				rows: toInt(r['rows'] ?? r['rowspan']),
			};
		})
		.filter((row) => row.img);

	return parsed.map((row, i) => {
		const auto = row.cols === undefined && row.rows === undefined;
		const [pc, pr] = PATTERN[i % PATTERN.length];
		const c = clamp(auto ? pc : row.cols ?? 1, 1, 4);
		const rw = clamp(auto ? pr : row.rows ?? 1, 1, 3);
		return {
			id: row.id,
			img: row.img,
			imgWidth: row.imgWidth,
			imgHeight: row.imgHeight,
			titulo: row.titulo,
			tag: row.tag,
			spans: `${COL[c]} ${ROW[rw]}`,
			big: c * rw >= 4,
		};
	});
}
