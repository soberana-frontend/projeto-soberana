import CtaBanner from '@/components/ui/CtaBanner';
import ScrollToHash from '@/components/ui/ScrollToHash';
import { Hero, Stats } from '@/features/hero';
import { CredentialCards, SealStrip } from '@/features/credentials';
import { ServiceCards } from '@/features/services';
import { Segments } from '@/features/segments';
import { Team, Leadership } from '@/features/team';
import { News } from '@/features/news';
import { SocialAction } from '@/features/social';
import { getServices } from '@/lib/content';
import { CONTACT_EMAIL, PHONE_E164, SITE_URL } from '@/lib/site';
import { SHOW_LEADERSHIP, SHOW_NEWS, SHOW_SOCIAL_ACTION } from '@/lib/content-flags';

// Company data for search engines (schema.org)
const COMPANY_JSON_LD = {
	'@context': 'https://schema.org',
	'@type': 'LocalBusiness',
	name: 'Soberana Segurança e Vigilância',
	url: SITE_URL,
	image: `${SITE_URL}/opengraph-image.png`,
	telephone: PHONE_E164,
	email: CONTACT_EMAIL,
	foundingDate: '1996-01-30',
	areaServed: 'Distrito Federal',
	address: {
		'@type': 'PostalAddress',
		streetAddress: 'ADE Conj. 20, Lt. 07',
		addressLocality: 'Águas Claras',
		addressRegion: 'DF',
		postalCode: '71989-300',
		addressCountry: 'BR',
	},
};

export default async function Home() {
	const services = await getServices();

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(COMPANY_JSON_LD) }} />
			<main>
				<Hero />
				<Stats />
				<SealStrip />
				<CredentialCards />
				<ServiceCards services={services} />
				<Segments />
				<Team />
				{SHOW_LEADERSHIP && <Leadership />}
				{SHOW_NEWS && <News />}
				{SHOW_SOCIAL_ACTION && <SocialAction />}
				<CtaBanner />
			</main>
			<ScrollToHash />
		</>
	);
}
