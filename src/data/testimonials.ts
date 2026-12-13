import { siteTranslations, type LocalizedText } from './site-content';
import { localizedFromRow, pick, toRecord } from './sheet-fields';

/**
 * Testimonios verificados de la portada.
 *
 * La pestaña `Testimonios` del Google Sheet es la fuente principal; mientras no
 * exista (o si tarda en responder) se conservan los tres testimonios locales.
 */
export interface NormalizedTestimonial {
	id: string;
	nombre: string;
	ciudad: string;
	tour: string;
	/** Calificación de 0 a 5 estrellas. */
	calificacion: number;
	texto: LocalizedText;
}

const localText = (key: string): LocalizedText => siteTranslations[key] ?? {
	es: '',
	en: '',
	fr: '',
	jp: '',
};

/** Los tres testimonios que ya se mostraban, en los cuatro idiomas. */
export const fallbackTestimonials: NormalizedTestimonial[] = [1, 2, 3].map((n) => ({
	id: `local-${n}`,
	nombre: localText(`review-${n}-name`).es,
	ciudad: localText(`review-${n}-place`).es,
	tour: localText(`review-${n}-tour`).es,
	calificacion: 5,
	texto: localText(`review-${n}-text`),
}));

const parseRating = (value: string): number => {
	const parsed = Number.parseFloat(value.replace(',', '.'));
	if (!Number.isFinite(parsed)) return 5;
	return Math.min(5, Math.max(1, Math.round(parsed)));
};

export function buildTestimonials(
	rows: Record<string, any>[] = [],
): NormalizedTestimonial[] {
	const testimonials = rows
		.map((row, index): NormalizedTestimonial | null => {
			const record = toRecord(row);

			const texto = localizedFromRow(record, ['texto', 'text', 'testimonio', 'review']);
			const nombre = pick(record, ['nombre', 'name', 'cliente']);

			if (!nombre && !texto.es) return null;

			return {
				id: pick(record, ['id']) || `testimonio-${index + 1}`,
				nombre,
				ciudad: pick(record, ['ciudad', 'city', 'lugar', 'place']),
				tour: pick(record, ['tour', 'experiencia', 'experience']),
				calificacion: parseRating(pick(record, ['calificacion', 'rating', 'estrellas'])),
				texto,
			};
		})
		.filter((item): item is NormalizedTestimonial => item !== null);

	return testimonials.length > 0 ? testimonials : fallbackTestimonials;
}
