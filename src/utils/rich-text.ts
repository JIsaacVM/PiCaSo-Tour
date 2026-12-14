/**
 * Texto enriquecido mínimo para las celdas de `Textos`.
 *
 * El contenido que llega del Google Sheet se trata siempre como texto: primero
 * se escapa cualquier HTML y después solo se permite `**negritas**`. Así un
 * valor mal pegado no puede inyectar etiquetas en la página.
 */

const HTML_ESCAPES: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;',
};

export function escapeHtml(value: unknown): string {
	return String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

/** Escapa el HTML y convierte `**texto**` en `<strong>` y saltos en `<br />`. */
export function renderRichText(value: unknown): string {
	return escapeHtml(value)
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/\r?\n/g, '<br />');
}
