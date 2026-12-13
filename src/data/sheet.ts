import { getSheetsUrl } from './sheets-url';

export interface SheetData {
	tours: Record<string, any>[];
	translations: Record<string, any>;
	gallery: Record<string, any>[];
	certifications: Record<string, any>[];
	testimonials: Record<string, any>[];
}

/** Si el Sheet tarda más de esto, el sitio sigue con los datos locales. */
const SHEET_TIMEOUT_MS = 6000;

/** El Sheet cambia con poca frecuencia: una lectura por minuto es suficiente. */
const CACHE_TTL_MS = 60_000;

/** Tras un fallo se reintenta pronto, pero sin castigar cada visita. */
const ERROR_TTL_MS = 20_000;

let cache: { data: SheetData; expires: number } | null = null;
let inFlight: Promise<SheetData> | null = null;

const emptyData = (): SheetData => ({
	tours: [],
	translations: {},
	gallery: [],
	certifications: [],
	testimonials: [],
});

/** Toma la primera pestaña que llegue como arreglo, sin importar su nombre. */
const firstArray = (
	json: Record<string, any>,
	names: string[],
): Record<string, any>[] => {
	for (const name of names) {
		const value = json[name];
		if (Array.isArray(value)) return value;
	}
	return [];
};

/** Único punto de lectura del Google Sheet para todas las páginas del sitio. */
export async function getSheetData(): Promise<SheetData> {
	const apiUrl = getSheetsUrl();

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), SHEET_TIMEOUT_MS);

	try {
		const res = await fetch(apiUrl, {
			signal: controller.signal,
			cache: 'no-store',
			redirect: 'follow',
			headers: { Accept: 'application/json' },
		});

		if (!res.ok) {
			throw new Error(`Google Apps Script respondió con estado ${res.status}`);
		}

		let json: Record<string, any>;
		try {
			json = await res.json();
		} catch {
			throw new Error(
				"La respuesta de Google Sheets no es JSON. Revisa la URL /exec y que el acceso sea 'Cualquiera'.",
			);
		}

		return {
			tours: json.tours ?? [],
			translations: json.translations ?? {},
			gallery: json.gallery ?? [],
			certifications: firstArray(json, [
				'certifications',
				'certificaciones',
				'certificates',
			]),
			testimonials: firstArray(json, ['testimonials', 'testimonios']),
		};
	} finally {
		clearTimeout(timeoutId);
	}
}

/** En páginas secundarias, un fallo del Sheet no debe impedir mostrar el contenido. */
export async function getSheetDataSafe(): Promise<SheetData> {
	if (cache && cache.expires > Date.now()) return cache.data;

	if (!inFlight) {
		inFlight = getSheetData()
			.then((data) => {
				cache = { data, expires: Date.now() + CACHE_TTL_MS };
				return data;
			})
			.catch((error) => {
				// Un timeout esperado cae al fallback local sin ensuciar la consola.
				if ((error as Error)?.name !== 'AbortError') {
					console.error('No se pudo leer Google Sheets:', error);
				}
				const fallback = emptyData();
				cache = { data: fallback, expires: Date.now() + ERROR_TTL_MS };
				return fallback;
			})
			.finally(() => {
				inFlight = null;
			});
	}

	return inFlight;
}
