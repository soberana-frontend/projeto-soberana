/** Remove acentos, mantendo a ordem das letras. */
function stripAccents(text: string): string {
	return text.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/**
 * Slug de um texto livre. Usado para derivar a URL de cada segmento a partir
 * do título que vem da API, então o endereço acompanha o conteúdo sem que
 * seja preciso guardar o slug no banco.
 */
export function slugify(text: string): string {
	return stripAccents(text)
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** Mesma normalização, sem virar slug: usado para casar títulos em mapas. */
export function normalizeKey(text: string): string {
	return stripAccents(text).trim().toLowerCase();
}
