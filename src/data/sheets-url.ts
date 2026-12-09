/**
 * Endpoint activo del Google Apps Script que publica las pestañas `Textos`,
 * `Tours` y `Gallery` de la hoja de cálculo.
 *
 * `SHEETS_URL` puede sobrescribirlo desde `.env` o Vercel, pero el valor por
 * defecto siempre apunta al Web App vigente: así el sitio y la sincronización
 * en vivo no se quedan con una URL vieja si falta la variable de entorno.
 */
export const DEFAULT_SHEETS_URL =
	'https://script.google.com/macros/s/AKfycbwEx00QDVSBiFseXgP6sXa6nAvcE0hIUKdKginG1lxAErZbyv8yugaLY9p2QscXJit5rg/exec';

/** URL configurada, sin espacios accidentales, o el endpoint activo. */
export function getSheetsUrl(): string {
	const configured = import.meta.env.SHEETS_URL;
	return typeof configured === 'string' && configured.trim()
		? configured.trim()
		: DEFAULT_SHEETS_URL;
}
