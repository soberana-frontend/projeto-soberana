import CtaBanner from '@/components/ui/CtaBanner';
import { Hero, Stats } from '@/features/hero';
import { CredentialCards, SealStrip } from '@/features/credentials';
import { ServicesCarousel } from '@/features/services';
import { Segments } from '@/features/segments';
import { Team, Leadership } from '@/features/team';
import { News } from '@/features/news';
import { SocialAction } from '@/features/social';
import { getServices } from '@/lib/api-client';
import { SHOW_LEADERSHIP, SHOW_NEWS, SHOW_SOCIAL_ACTION } from '@/lib/content-flags';

export default async function Home() {
	const services = await getServices();

	return (
		<>
			<main>
				<Hero />
				<Stats />
				<SealStrip />
				<CredentialCards />
				<ServicesCarousel services={services} />
				<Segments />
				<Team />
				{SHOW_LEADERSHIP && <Leadership />}
				{SHOW_NEWS && <News />}
				{SHOW_SOCIAL_ACTION && <SocialAction />}
				<CtaBanner />
			</main>
		</>
	);
}
