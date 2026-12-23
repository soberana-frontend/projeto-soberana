import { adminFetch } from './admin-api';

/**
 * Asks before deleting a person's record for good, as they may request under the LGPD.
 * Returns true only when the server really deleted it.
 */
export async function confirmAndDelete(path: string, name: string): Promise<boolean> {
	if (!window.confirm(`Excluir o registro de ${name}? Não dá para desfazer.`)) return false;
	try {
		const res = await adminFetch(path, { method: 'DELETE' });
		if (res.ok) return true;
	} catch {
		// Fall through to the message below
	}
	window.alert('Não foi possível excluir. Atualize a página e tente de novo.');
	return false;
}
