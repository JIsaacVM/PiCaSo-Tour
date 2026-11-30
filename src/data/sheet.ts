export interface SheetData {
	tours: Record<string, any>[];
	translations: Record<string, any>;
	gallery: Record<string, any>[];
}

/** Si el Sheet tarda más de esto, el sitio sigue con los datos locales. */
const SHEET_TIMEOUT_MS = 2000;

/** Único punto de lectura del Google Sheet para todas las páginas del sitio. */
export async function getSheetData(): Promise<SheetData> {
	const apiUrl = import.meta.env.SHEETS_URL;

	if (!apiUrl) {
		throw new Error(
			'Falta la variable de entorno SHEETS_URL (.env local y Vercel → Settings → Environment Variables).',
		);
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), SHEET_TIMEOUT_MS);

	try {
		const res = await fetch(apiUrl, { signal: controller.signal });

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
		};
	} finally {
		clearTimeout(timeoutId);
	}
}

/** En páginas secundarias, un fallo del Sheet no debe impedir mostrar el contenido. */
export async function getSheetDataSafe(): Promise<SheetData> {
	try {
		return await getSheetData();
	} catch (error) {
		// Un timeout esperado cae al fallback local sin ensuciar la consola.
		if ((error as Error)?.name !== 'AbortError') {
			console.error('No se pudo leer Google Sheets:', error);
		}
		return { tours: [], translations: {}, gallery: [] };
	}
}
