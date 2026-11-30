export interface SheetData {
	tours: Record<string, any>[];
	translations: Record<string, any>;
	gallery: Record<string, any>[];
}

/** Único punto de lectura del Google Sheet para todas las páginas del sitio. */
export async function getSheetData(): Promise<SheetData> {
	const apiUrl = import.meta.env.SHEETS_URL;

	if (!apiUrl) {
		throw new Error(
			'Falta la variable de entorno SHEETS_URL (.env local y Vercel → Settings → Environment Variables).',
		);
	}

	const res = await fetch(apiUrl);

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
}

/** En páginas secundarias, un fallo del Sheet no debe impedir mostrar el contenido. */
export async function getSheetDataSafe(): Promise<SheetData> {
	try {
		return await getSheetData();
	} catch (error) {
		console.error('No se pudo leer Google Sheets:', error);
		return { tours: [], translations: {}, gallery: [] };
	}
}
