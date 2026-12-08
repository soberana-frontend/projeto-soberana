'use client';

import { useEffect, useRef, useState } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';

const STORAGE_KEY = 'soberana-cookie-consent';

type Consent = 'all' | 'necessary';

interface CookieConsentProps {
	gaId?: string;
}

export default function CookieConsent({ gaId }: CookieConsentProps) {
	// undefined = still reading localStorage; null = no choice yet
	const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
	const bannerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let saved: string | null = null;
		try {
			saved = localStorage.getItem(STORAGE_KEY);
		} catch {
			// localStorage unavailable: show the banner every visit
		}
		setConsent(saved === 'all' || saved === 'necessary' ? saved : null);
	}, []);

	// Expose the banner height (plus its bottom offset) so the floating WhatsApp button can sit above it
	useEffect(() => {
		const root = document.documentElement;
		const el = bannerRef.current;
		if (consent !== null || !el) {
			root.style.removeProperty('--cookie-h');
			return;
		}
		const update = () => root.style.setProperty('--cookie-h', `${el.offsetHeight + 20}px`);
		update();
		const ro = new ResizeObserver(update);
		ro.observe(el);
		return () => {
			ro.disconnect();
			root.style.removeProperty('--cookie-h');
		};
	}, [consent]);

	const choose = (value: Consent) => {
		try {
			localStorage.setItem(STORAGE_KEY, value);
		} catch {
			// ignore: the choice still applies for this visit
		}
		setConsent(value);
	};

	return (
		<>
			{/* Google Analytics only loads after the visitor accepts all cookies */}
			{consent === 'all' && gaId && <GoogleAnalytics gaId={gaId} />}

			{consent === null && (
				<div ref={bannerRef} className="cookie-banner" role="region" aria-label="Aviso de cookies">
					<p>
						Usamos cookies para o site funcionar e, com a sua permissão, para entender como ele é usado. Seus dados
						são protegidos de acordo com a LGPD.{' '}
						<a href="/lgpd">Saiba mais</a>
					</p>
					<div className="cookie-actions">
						<button type="button" className="btn cookie-secondary" onClick={() => choose('necessary')}>
							Somente necessários
						</button>
						<button type="button" className="btn" onClick={() => choose('all')}>
							Aceitar
						</button>
					</div>
				</div>
			)}
		</>
	);
}
