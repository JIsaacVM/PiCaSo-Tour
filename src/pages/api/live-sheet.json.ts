import type { APIRoute } from 'astro';
import { getSheetsUrl } from '../../data/sheets-url';

/**
 * Lectura fresca del Google Sheet para la sincronización en vivo.
 *
 * El navegador no llama directo al Apps Script: Google a veces redirige a
 * `script.googleusercontent.com` sin cabeceras CORS. Esta ruta hace la lectura
 * desde el servidor, sin caché, y devuelve el JSON limpio en cada petición.
 * Así cualquier cambio en la hoja se ve en el navegador al instante.
 */
export const prerender = false;

interface LiveData {
	tours: Record<string, any>[];
	translations: Record<string, any>;
	gallery: Record<string, any>[];
	certifications: Record<string, any>[];
	testimonials: Record<string, any>[];
}

type SheetResult =
	| { ok: true; data: LiveData }
	| { ok: false; status: number; message: string };

/**
 * Solo deduplica peticiones simultáneas (varias pestañas cargando a la vez).
 * No guarda resultados: cada visita vuelve a leer la hoja.
 */
let inFlight: Promise<SheetResult> | null = null;

const json = (body: unknown, status: number) =>
	new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store, max-age=0',
			Pragma: 'no-cache',
		},
	});

/** Toma la primera pestaña que llegue como arreglo, sin importar su nombre. */
const firstArray = (
	data: Record<string, any>,
	names: string[],
): Record<string, any>[] => {
	for (const name of names) {
		if (Array.isArray(data[name])) return data[name];
	}
	return [];
};

async function readSheet(): Promise<SheetResult> {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 8000);

	try {
		const target = new URL(getSheetsUrl());
		// Evita que Google o un intermediario sirvan una copia vieja del /exec.
		target.searchParams.set('t', String(Date.now()));

		const response = await fetch(target, {
			cache: 'no-store',
			redirect: 'follow',
			signal: controller.signal,
			headers: { Accept: 'application/json' },
		});

		if (!response.ok) {
			if (response.status === 401 || response.status === 403) {
				return {
					ok: false,
					status: response.status,
					message:
						'El Apps Script dejó de ser público: revisa que esté publicado con acceso "Cualquier persona".',
				};
			}

			return {
				ok: false,
				status: 502,
				message: `Google Apps Script respondió ${response.status}.`,
			};
		}

		let data: Record<string, any>;
		try {
			data = await response.json();
		} catch {
			return {
				ok: false,
				status: 502,
				message: 'La respuesta de Google Sheets no es JSON válido.',
			};
		}

		return {
			ok: true,
			data: {
				tours: Array.isArray(data.tours) ? data.tours : [],
				translations:
					data.translations && typeof data.translations === 'object'
						? data.translations
						: {},
				gallery: Array.isArray(data.gallery) ? data.gallery : [],
				certifications: firstArray(data, [
					'certifications',
					'certificaciones',
					'certificates',
				]),
				testimonials: firstArray(data, ['testimonials', 'testimonios']),
			},
		};
	} catch (error) {
		const aborted = (error as Error)?.name === 'AbortError';
		return {
			ok: false,
			status: aborted ? 504 : 502,
			message: aborted
				? 'Google Sheets tardó demasiado en responder.'
				: 'No se pudo leer Google Sheets.',
		};
	} finally {
		clearTimeout(timeout);
	}
}

export const GET: APIRoute = async () => {
	if (!inFlight) {
		inFlight = readSheet().finally(() => {
			inFlight = null;
		});
	}

	const result = await inFlight;
	if (result.ok) return json(result.data, 200);

	return json({ error: result.message }, result.status);
};
