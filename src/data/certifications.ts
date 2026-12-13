import type { LocalImage } from './local-images';
import type { LocalizedText } from './site-content';
import { hasLocalizedValue, localizedFromRow, pick, toRecord } from './sheet-fields';
import { formatDriveImageUrl, formatDrivePdfUrl } from '../utils/drive';

/**
 * Certificaciones y avales que se muestran en la portada.
 *
 * Se alimentan de la pestaña `Certificaciones` del Google Sheet. Si la pestaña
 * no existe todavía o llega vacía, la lista queda vacía y la sección se oculta
 * sin romper el render ni la sincronización en vivo.
 */
export interface NormalizedCertification {
	id: string;
	titulo: LocalizedText;
	descripcion: LocalizedText;
	imagen?: LocalImage;
	/** Vista previa del PDF en Drive (`/file/d/ID/preview`). */
	pdfUrl: string | null;
}

const buildCertification = (
	row: Record<string, any>,
	index: number,
): NormalizedCertification | null => {
	const record = toRecord(row);

	const titulo = localizedFromRow(record, ['titulo', 'title', 'nombre', 'name']);
	const descripcion = localizedFromRow(record, ['desc', 'descripcion', 'description']);

	const rawImage = pick(record, ['imagen', 'image', 'imageurl', 'image_url']);
	const image = formatDriveImageUrl(rawImage);

	const pdfUrl = formatDrivePdfUrl(pick(record, ['pdfurl', 'pdf', 'pdf_url']));

	// Las filas completamente vacías no generan tarjeta.
	if (!hasLocalizedValue(titulo) && !hasLocalizedValue(descripcion) && !image) {
		return null;
	}

	const id = pick(record, ['id']) || `cert-${index + 1}`;

	return {
		id,
		titulo,
		descripcion,
		imagen: image ? { src: image, width: 0, height: 0 } : undefined,
		pdfUrl,
	};
};

export function buildCertifications(
	rows: Record<string, any>[] = [],
): NormalizedCertification[] {
	return rows
		.map((row, index) => buildCertification(row, index))
		.filter((item): item is NormalizedCertification => item !== null);
}
