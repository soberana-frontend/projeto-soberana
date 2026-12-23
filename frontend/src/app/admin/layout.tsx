'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/lib/admin-api';

const NAV_ITEMS = [
	{ href: '/admin/budgets', label: 'Orçamentos' },
	{ href: '/admin/candidates', label: 'Candidaturas' },
	{ href: '/admin/news', label: 'Notícias' },
	{ href: '/admin/services', label: 'Serviços' },
];

// Access control lives in src/proxy.ts (the session cookie is HttpOnly, so it can't be read here)
export default function AdminLayout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();

	if (pathname === '/admin/login') return <>{children}</>;

	return (
 <div className="form-dark" style={{ display: 'flex', minHeight: '100vh' }}>
 <aside style={{ width: '250px', background: 'var(--surf)', borderRight: '1px solid var(--line)', padding: '1.5rem' }}>
 <h2 style={{ color: 'var(--gold)', marginBottom: '2rem', fontSize: '1.2rem' }}>Painel Soberana</h2>
 <nav>
 <ul style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', listStyle: 'none', padding: 0 }}>
 {NAV_ITEMS.map((item) => (
 <li key={item.href} style={{ marginBottom: '0.5rem' }}>
 <Link
 href={item.href}
 style={{
 display: 'block',
 padding: '0.75rem',
 borderRadius: '6px',
 color: pathname === item.href ? 'var(--gold)' : 'var(--tx)',
 background: pathname === item.href ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
 textDecoration: 'none'
 }}
 >
 {item.label}
 </Link>
 </li>
 ))}
 </ul>
 </nav>
 <button
 onClick={logout}
 style={{ marginTop: '2rem', width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--line)', borderRadius: '6px', color: 'var(--mut)', cursor: 'pointer' }}
 >
 Sair do Painel
 </button>
 </aside>
 <main style={{ flex: 1, padding: '2rem', background: 'var(--bg)', color: 'var(--tx)' }}>
 {children}
 </main>
 </div>
	);
}