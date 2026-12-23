import PageHero from '@/components/ui/PageHero';
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164 } from '@/lib/site';

interface ContactChannelPageProps {
	eyebrow: string;
	title: string;
	intro: string;
	/** What the channel is for. */
	topics: string[];
	/** What to include in the message. */
	details: string[];
	/** Subject of the e-mail, so the team can tell the channels apart. */
	subject: string;
}

const listStyle = { paddingLeft: '1.25rem', display: 'grid', gap: '0.5rem' };
const headingStyle = { fontSize: 'clamp(1.2rem, 1.1rem + 0.5vw, 1.45rem)', marginBottom: '0.5rem' };

/** Page of a contact channel (ombudsman, ethics): what it is for and how to reach it. */
export default function ContactChannelPage({ eyebrow, title, intro, topics, details, subject }: ContactChannelPageProps) {
	return (
		<main>
			<PageHero eyebrow={eyebrow} title={title} />
			<div className="w" style={{ maxWidth: '760px', padding: '3rem 0 4rem', lineHeight: 1.7 }}>
				<p style={{ fontSize: '1.1rem' }}>{intro}</p>

				<section style={{ padding: 0, marginTop: '2rem' }}>
					<h2 style={headingStyle}>Quando usar</h2>
					<ul style={listStyle}>
						{topics.map((topic) => (
							<li key={topic}>{topic}</li>
						))}
					</ul>
				</section>

				<section style={{ padding: 0, marginTop: '2rem' }}>
					<h2 style={headingStyle}>O que contar</h2>
					<ul style={listStyle}>
						{details.map((detail) => (
							<li key={detail}>{detail}</li>
						))}
					</ul>
				</section>

				<section style={{ padding: 0, marginTop: '2rem' }}>
					<h2 style={headingStyle}>Como falar com a gente</h2>
					<p>
						E-mail:{' '}
						<a
							href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}
							style={{ color: 'var(--link)', textDecoration: 'underline' }}
						>
							{CONTACT_EMAIL}
						</a>
						<br />
						Telefone:{' '}
						<a href={`tel:${PHONE_E164}`} style={{ color: 'var(--link)', textDecoration: 'underline' }}>
							{PHONE_DISPLAY}
						</a>
					</p>
					<p style={{ marginTop: '0.75rem' }}>No e-mail, mantenha o assunto “{subject}”. Em uma emergência, ligue 190.</p>
				</section>
			</div>
		</main>
	);
}
