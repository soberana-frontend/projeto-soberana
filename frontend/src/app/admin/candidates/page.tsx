'use client';

import { Fragment, useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';
import { confirmAndDelete } from '@/lib/admin-delete';
import { serviceLabel } from '@/features/services/service-catalog';
import type { JobApplication } from '@/lib/types';

const cell = { padding: '0.75rem' };

export default function AdminCandidatesPage() {
	const [candidates, setCandidates] = useState<JobApplication[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		const load = async () => {
			try {
				const res = await adminFetch('/job-applications?take=100');
				if (res.ok) {
					setCandidates(await res.json());
				} else {
					setError('Erro ao carregar candidaturas.');
				}
			} catch {
				setError('Erro de conexão com o servidor.');
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	const remove = async (candidate: JobApplication) => {
		if (await confirmAndDelete(`/job-applications/${candidate.id}`, candidate.name)) {
			setCandidates((prev) => prev.filter((c) => c.id !== candidate.id));
		}
	};

	if (loading) return <p style={{ padding: '2rem' }}>Carregando candidaturas...</p>;
	if (error) return <p style={{ padding: '2rem', color: '#ffcccc' }}>{error}</p>;

	return (
		<div>
			<h1 style={{ marginBottom: '1.5rem', color: 'var(--gold)' }}>Candidaturas</h1>
			<div style={{ overflowX: 'auto' }}>
				<table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
					<thead>
						<tr style={{ borderBottom: '1px solid var(--line)', textAlign: 'left' }}>
							<th style={cell}>Data</th>
							<th style={cell}>Nome</th>
							<th style={cell}>Contato</th>
							<th style={cell}>Área</th>
							<th style={cell}>Ações</th>
						</tr>
					</thead>
					<tbody>
						{candidates.length === 0 ? (
							<tr><td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--mut)' }}>Nenhuma candidatura recebida.</td></tr>
						) : (
							candidates.map((c) => (
								<Fragment key={c.id}>
									<tr>
										<td style={cell}>{new Date(c.createdAt).toLocaleDateString('pt-BR')}</td>
										<td style={cell}>{c.name}</td>
										<td style={cell}>{c.phone}<br />{c.email}</td>
										<td style={cell}>{serviceLabel(c.position)}</td>
										<td style={cell}>
											<button
												type="button"
												onClick={() => remove(c)}
												style={{ padding: '0.25rem 0.5rem', borderRadius: '4px', background: 'transparent', color: '#ef4444', border: '1px solid #ef4444', cursor: 'pointer' }}
											>
												Excluir
											</button>
										</td>
									</tr>
									<tr style={{ borderBottom: '1px solid var(--line)' }}>
										<td colSpan={5} style={{ padding: '0 0.75rem 0.75rem', color: 'var(--mut)', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
											{c.message}
										</td>
									</tr>
								</Fragment>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}
