/**
 * Enlaces de Google Drive usados por el sistema autogestivo.
 *
 * El cliente sube fotos e itinerarios a Google Drive y pega los enlaces en la
 * hoja `Tours`. Google entrega enlaces de compartir que no se pueden usar de
 * forma directa ni en una etiqueta `<img>` ni como vista previa de un PDF
 * (`/file/d/ID/view`, `open?id=ID`, `uc?id=ID`), así que aquí se normalizan a
 * URLs limpias. Los enlaces externos directos se devuelven sin cambios.
 */

/** Dominios de Google que pueden contener un archivo de Drive. */
const GOOGLE_HOST = /(^|\.)(google\.com|googleusercontent\.com)$/i;

/** Host específico de los archivos de Drive. */
const DRIVE_HOST = /(^|\.)drive\.google\.com$/i;

/** Host de imágenes servidas por Google (ya renderizables). */
const GOOGLE_IMAGE_HOST = /(^|\.)googleusercontent\.com$/i;

/** Los IDs de Drive son alfanuméricos, con guiones o guiones bajos. */
const DRIVE_FILE_ID = /^[A-Za-z0-9_-]{10,}$/;

/** Acepta URLs completas o dominios sin protocolo (`drive.google.com/...`). */
const withProtocol = (value: string) =>
	/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;

/** Convierte un texto en URL http(s) válida o devuelve `null`. */
function parseHttpUrl(value?: string): URL | null {
	if (typeof value !== 'string') return null;

	const raw = value.trim();
	if (!raw) return null;

	// Las rutas relativas locales no son enlaces externos válidos.
	if (raw.startsWith('/') || raw.startsWith('./') || raw.startsWith('../')) return null;

	let parsed: URL;
	try {
		parsed = new URL(withProtocol(raw));
	} catch {
		return null;
	}

	if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;

	return parsed;
}

/** Extrae el ID de un archivo de Drive desde cualquiera de sus formatos. */
function extractDriveFileId(parsed: URL): string {
	return (
		parsed.pathname.match(/\/(?:file\/)?d\/([^/]+)/)?.[1] ??
		parsed.searchParams.get('id') ??
		''
	);
}

/**
 * Convierte un enlace de Google Drive en una URL renderizable dentro de una
 * etiqueta `<img>`. Si ya es una URL externa directa, la devuelve limpia sin
 * modificarla. Devuelve `null` cuando el valor está vacío o no es una URL http(s)
 * válida, o cuando es un enlace de Google que no apunta a una imagen.
 */
export function formatDriveImageUrl(url?: string): string | null {
	const parsed = parseHttpUrl(url);
	if (!parsed) return null;

	if (DRIVE_HOST.test(parsed.hostname)) {
		const id = extractDriveFileId(parsed);
		return DRIVE_FILE_ID.test(id)
			? `https://lh3.googleusercontent.com/d/${id}=w1600`
			: null;
	}

	// googleusercontent.com ya sirve la imagen directamente (lh3, etc.).
	if (GOOGLE_IMAGE_HOST.test(parsed.hostname)) return parsed.toString();

	// Cualquier otro enlace de Google (Docs, carpetas...) no es una imagen.
	if (GOOGLE_HOST.test(parsed.hostname)) return null;

	// Enlaces externos directos: se respetan tal cual, ya limpios.
	return parsed.toString();
}

/**
 * Convierte un enlace de Google Drive en una URL de vista previa del PDF, o
 * devuelve el enlace intacto si ya apunta directamente a un `.pdf`. Devuelve
 * `null` cuando el valor está vacío, no es una URL válida o no apunta a un
 * archivo descargable.
 */
export function formatDrivePdfUrl(url?: string): string | null {
	const parsed = parseHttpUrl(url);
	if (!parsed) return null;

	// Enlaces directos a un PDF fuera de Google: se respetan tal cual.
	if (!GOOGLE_HOST.test(parsed.hostname)) {
		return /\.pdf$/i.test(parsed.pathname) ? parsed.toString() : null;
	}

	if (!DRIVE_HOST.test(parsed.hostname)) return null;

	const id = extractDriveFileId(parsed);
	if (!DRIVE_FILE_ID.test(id)) return null;

	return `https://drive.google.com/file/d/${id}/preview`;
}

/**
 * Descarga directa del mismo archivo. Se usa solo si en el futuro se quiere
 * ofrecer un botón de descarga además del de vista previa.
 */
export function getDrivePdfDownloadUrl(url?: string): string | null {
	const preview = formatDrivePdfUrl(url);
	if (!preview) return null;

	const match = preview.match(/^https:\/\/drive\.google\.com\/file\/d\/([^/]+)\//);
	if (!match) return preview;

	return `https://drive.google.com/uc?export=download&id=${match[1]}`;
}

/**
 * Convierte la celda `galeria` del Sheet en una lista de URLs válidas.
 *
 * La celda puede traer 0, 1 o N enlaces separados por comas, puntos y coma,
 * saltos de línea o incluso envueltos entre paréntesis. Se extraen con una
 * expresión regular global para tolerar todo ese formato, y cada enlace se
 * normaliza con `formatDriveImageUrl()`. Los valores vacíos o inválidos se
 * descartan.
 */
export function parseGalleryUrls(rawGallery?: string): string[] {
	if (typeof rawGallery !== 'string' || !rawGallery.trim()) return [];

	const matches = rawGallery.match(/https?:\/\/[^\s,;)(\]]+/g) ?? [];

	return matches
		.map((entry) => entry.trim().replace(/[.,]+$/, ''))
		.map((entry) => formatDriveImageUrl(entry))
		.filter((url): url is string => Boolean(url));
}
