import type { LocalizedText } from './site-content';

/**
 * Utilidades compartidas para leer filas del Google Sheet.
 *
 * El Apps Script entrega cada fila con los encabezados tal cual se escribieron
 * en la hoja (`titulo_es`, `Titulo ES`, `PDF URL`...). Estas funciones
 * normalizan los nombres para que `Tours`, `Certificaciones` y `Testimonios`
 * lean las celdas con las mismas reglas y sin romperse por mayúsculas,
 * acentos o espacios.
 */

/** Minúsculas, sin acentos y sin separadores (`titulo_es` → `tituloes`). */
export const normalizeField = (value: string) =>
	String(value)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]/g, '');

/** Copia la fila con las claves normalizadas. */
export const toRecord = (row: Record<string, any>): Record<string, any> => {
	const record: Record<string, any> = {};
	for (const [key, value] of Object.entries(row)) record[normalizeField(key)] = value;
	return record;
};

/** Primer valor no vacío entre varios nombres de columna posibles. */
export const pick = (record: Record<string, any>, names: string[]): string => {
	for (const name of names) {
		const value = record[name];
		if (value !== undefined && value !== null && String(value).trim() !== '') {
			return String(value).trim();
		}
	}
	return '';
};

/**
 * Arma un texto en los cuatro idiomas a partir de columnas `base + es/en/fr/jp`
 * (por ejemplo `titulo_es`, `titulo_en`...). Si falta un idioma se reutiliza el
 * español y, si tampoco existe, el respaldo local.
 */
export const localizedFromRow = (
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

/** `true` cuando al menos un idioma tiene contenido. */
export const hasLocalizedValue = (text: LocalizedText | undefined): boolean =>
	Boolean(text && (text.es || text.en || text.fr || text.jp));
