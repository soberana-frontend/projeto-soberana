import { WHATSAPP_URL } from '@/lib/site';

export default function WhatsAppButton() {
	return (
		<a className="wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
			{/* Phones show only the icon, so the button does not cover the content */}
			<svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
				<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
				<path className="wa-lines" d="M7 9h10M7 12.5h6" />
			</svg>
			<span className="wa-text">WhatsApp</span>
		</a>
	);
}
