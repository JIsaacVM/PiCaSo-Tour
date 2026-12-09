import { experiences, whatsappLink, type Experience } from './experiences';
import { tourImages, type LocalImage } from './local-images';
import type { LocalizedText } from './site-content';
import {
	formatDriveImageUrl,
	formatDrivePdfUrl,
	parseGalleryUrls,
} from '../utils/drive';

/**
 * Capa única que combina la pestaña "Tours" del Google Sheet con el respaldo
 * local. Así la home y las fichas de detalle leen exactamente los mismos datos:
 * id, títulos, descripciones, duración, precio, imagen y enlace de WhatsApp.
 */
export interface NormalizedTour {
	id: number;
	slug?: string;
	titulo: LocalizedText;
	descripcion: LocalizedText;
	categoria?: LocalizedText;
	duracion: string;
	precio: string;
	imagen?: LocalImage;
	waLink: string;
	/** Enlace ya normalizado al itinerario (Drive o PDF directo). */
	pdf_url: string | null;
	/** Fotos extra de la galería, listas para renderizar en la ficha. */
	galeria: string[];
	/** Puntos destacados de la ficha, traducidos y listos para pintar. */
	highlights: LocalizedText[];
	/** Itinerario de la ficha, traducido y listo para pintar. */
	itinerario: LocalizedText[];
	experience?: Experience;
}

const norm = (s: string) =>
	String(s)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]/g, '');

const toRecord = (row: Record<string, any>) => {
	const record: Record<string, any> = {};
	for (const [key, value] of Object.entries(row)) record[norm(key)] = value;
	return record;
};

const pick = (record: Record<string, any>, names: string[]): string => {
	for (const name of names) {
		const value = record[name];
		if (value !== undefined && value !== null && String(value).trim() !== '') {
			return String(value).trim();
		}
	}
	return '';
};

const localizedFromRow = (
	row: Record<string, any>,
	bases: string[],
	fallback?: LocalizedText,
): LocalizedText => {
	const es = pick(row, [...bases.map((base) => `${base}es`), ...bases]);
	return {
		es: es || fallback?.es || '',
		en:
			pick(row, [...bases.map((base) => `${base}en`), ...bases]) ||
			fallback?.en ||
			es ||
			fallback?.es ||
			'',
		fr:
			pick(row, [...bases.map((base) => `${base}fr`), ...bases]) ||
			fallback?.fr ||
			es ||
			fallback?.es ||
			'',
		jp:
			pick(row, [...bases.flatMap((base) => [`${base}jp`, `${base}ja`]), ...bases]) ||
			fallback?.jp ||
			es ||
			fallback?.es ||
			'',
	};
};

/**
 * Listas de la pestaña `Tours`: `highlights_es` / `itinerary_es` (también se
 * aceptan `puntos_destacados`, `itinerario` y los sufijos `_en`, `_fr`, `_jp`).
 * Cada elemento se separa con `|` o con saltos de línea.
 */
const parseListCell = (value: string): string[] =>
	value
		.split(/\r?\n|\|/)
		.map((item) => item.trim())
		.filter(Boolean);

const localizedListFromRow = (
	row: Record<string, any>,
	bases: string[],
	fallback?: LocalizedText[],
): LocalizedText[] => {
	const pickLang = (lang: string): string[] => {
		const suffixes = lang === 'jp' ? ['jp', 'ja'] : [lang];
		const names = bases.flatMap((base) => suffixes.map((suffix) => `${base}${suffix}`));
		// La celda sin sufijo se interpreta como español.
		if (lang === 'es') names.push(...bases);
		return parseListCell(pick(row, names));
	};

	const es = pickLang('es');
	const en = pickLang('en');
	const fr = pickLang('fr');
	const jp = pickLang('jp');
	const count = Math.max(es.length, en.length, fr.length, jp.length);

	// Si la celda está vacía se conserva el contenido local actual.
	if (count === 0) return fallback ?? [];

	return Array.from({ length: count }, (_, index) => {
		const esText = es[index] || en[index] || fr[index] || jp[index] || '';
		return {
			es: esText,
			en: en[index] || esText,
			fr: fr[index] || esText,
			jp: jp[index] || esText,
		};
	});
};

const hasLocalizedValue = (text: LocalizedText | undefined): boolean =>
	Boolean(text && (text.es || text.en || text.fr || text.jp));

const formatPrice = (raw: unknown): string => {
	if (typeof raw === 'number' && Number.isFinite(raw)) {
		return `$${raw.toLocaleString('es-MX')} MXN`;
	}
	const text = String(raw ?? '').trim();
	if (!text) return '';
	if (/^\d+(\.\d+)?$/.test(text)) {
		return `$${Number(text).toLocaleString('es-MX')} MXN`;
	}
	return text;
};

const isWhatsAppLink = (value: string) =>
	/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(value);

const buildTour = (
	row: Record<string, any> | undefined,
	experience: Experience | undefined,
): NormalizedTour => {
	const record = row ? toRecord(row) : {};
	const id = Number(record['id'] ?? experience?.id ?? 0);

	// La hoja manda: si la celda tiene contenido, reemplaza el texto local; si
	// está vacía, se conserva el respaldo de `experiences.ts`.
	const sheetTitulo = localizedFromRow(record, ['titulo', 'title', 'nombre', 'name']);
	const sheetDescripcion = localizedFromRow(record, ['desc', 'descripcion', 'description']);
	const titulo = hasLocalizedValue(sheetTitulo)
		? sheetTitulo
		: (experience?.titulo ?? sheetTitulo);
	const descripcion = hasLocalizedValue(sheetDescripcion)
		? sheetDescripcion
		: (experience?.descripcion ?? sheetDescripcion);

	const sheetCategoria = localizedFromRow(record, ['categoria', 'category']);
	const categoria = hasLocalizedValue(sheetCategoria)
		? sheetCategoria
		: experience?.categoria;

	const duracion = pick(record, ['duracion', 'duration']) || experience?.duracion || '';
	const precio = formatPrice(record['precio'] ?? record['price']) || experience?.precio || '';

	const highlights = localizedListFromRow(
		record,
		['highlights', 'puntosdestacados'],
		experience?.highlights,
	);
	const itinerario = localizedListFromRow(
		record,
		['itinerary', 'itinerario'],
		experience?.itinerario,
	);

	// Si el Sheet trae una imagen válida (Drive o URL externa) manda, para que el
	// cliente pueda cambiarla sin tocar código. Las URLs de Facebook caducan y
	// devuelven 403, así que en ese caso se conserva la imagen local.
	const image = tourImages[String(id)];
	const rawImage = pick(record, ['imagen', 'image', 'imageurl', 'image_url']);
	const sheetImage = /fbcdn\.net/i.test(rawImage)
		? null
		: formatDriveImageUrl(rawImage);
	const imagen = sheetImage
		? { src: sheetImage, width: 0, height: 0 }
		: image;

	const rawWaLink = pick(record, ['walink', 'whatsapp', 'whatsapplink']);
	const waLink = isWhatsAppLink(rawWaLink)
		? rawWaLink
		: whatsappLink(titulo.es || experience?.titulo.es || 'PiCaSo Tours');

	// Columna del Sheet: `pdf_url` (también se aceptan `pdf` e `itinerario_pdf`).
	const rawPdf =
		pick(record, ['pdfurl', 'pdf', 'itinerariopdf', 'itinerariopdfurl']) ||
		experience?.pdf_url ||
		'';
	const pdf_url = formatDrivePdfUrl(rawPdf);

	// Columna del Sheet: `galeria` con N enlaces separados por , ; o saltos de línea.
	const rawGallery =
		pick(record, ['galeria', 'gallery', 'fotos', 'photos']) ||
		(experience?.galeria ?? []).join('\n');
	const galeria = parseGalleryUrls(rawGallery);

	return {
		id,
		slug: experience?.slug,
		titulo,
		descripcion,
		categoria,
		duracion,
		precio,
		imagen,
		waLink,
		pdf_url,
		galeria,
		highlights,
		itinerario,
		experience,
	};
};

/**
 * Devuelve las 6 experiencias oficiales en orden y, si el Sheet trae filas
 * nuevas, también las agrega al final. Nunca se pierde el respaldo local.
 */
export function buildTours(rows: Record<string, any>[] = []): NormalizedTour[] {
	const rowsById = new Map<string, Record<string, any>>();
	for (const row of rows) {
		const record = toRecord(row);
		const id = String(record['id'] ?? '').trim();
		if (id) rowsById.set(id, row);
	}

	const tours: NormalizedTour[] = [];
	const usedIds = new Set<string>();

	for (const experience of experiences) {
		const key = String(experience.id);
		tours.push(buildTour(rowsById.get(key), experience));
		usedIds.add(key);
	}

	for (const [id, row] of rowsById) {
		if (usedIds.has(id)) continue;
		tours.push(buildTour(row, undefined));
	}

	return tours;
}

export function getNormalizedTourBySlug(
	slug: string,
	rows: Record<string, any>[] = [],
): NormalizedTour | undefined {
	return buildTours(rows).find((tour) => tour.slug === slug);
}
