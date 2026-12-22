import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import type { ServiceItem } from '@/lib/types';
import { budgetHref, findService } from '../service-catalog';
import vigilancia from '@/assets/images/services/vigilancia.jpg';
import portaria from '@/assets/images/services/portaria.jpg';
import monitoramento from '@/assets/images/services/monitoramento.jpg';
import escolta from '@/assets/images/services/escolta.jpg';
import eventos from '@/assets/images/services/eventos.jpg';
import segurancaPessoal from '@/assets/images/services/seguranca-pessoal.jpg';
import limpeza from '@/assets/images/services/limpeza.jpg';

// Stock photos from Unsplash (free license). They do not show Soberana staff; sources are listed
// in docs/superpowers/specs/2026-12-22-service-cards-design.md. Replace the files to use real photos.
const PHOTOS: Record<string, StaticImageData> = {
	vigilancia,
	portaria,
	monitoramento,
	escolta,
	eventos,
	'seguranca-pessoal': segurancaPessoal,
	limpeza,
};

/**
 * Extra class that keeps the last row of the 3-column grid full, whatever the number of services.
 * The first card always takes two columns, so the grid holds `total + 1` cells.
 */
function lastRowClass(index: number, total: number): string {
	if (index === 0) return '';
	const leftover = (total + 1) % 3;
	if (leftover === 2 && index === total - 2) return ' svc-wide';
	if (leftover === 1 && index === total - 1) return ' svc-full';
	return '';
}

interface ServiceCardsProps {
	services: ServiceItem[];
}

export default function ServiceCards({ services }: ServiceCardsProps) {
	return (
		<section id="servicos">
			<div className="w">
				<p className="eyebrow">Serviços</p>
				<h2>Soluções para cada tipo de operação</h2>

				<ul className="svc-grid">
					{services.map((service, index) => {
						const known = findService(service.title);
						const photo = known && PHOTOS[known.key];

						return (
							<li key={service.id} className={`svc-item${lastRowClass(index, services.length)}`}>
								<Link className={`svc svc-${known?.key ?? 'other'}`} href={budgetHref(service.title)}>
									{photo && (
										<Image
											className="svc-photo"
											src={photo}
											alt=""
											fill
											sizes={index === 0 ? '(min-width: 1024px) 760px, 100vw' : '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw'}
										/>
									)}
									<div className="svc-text">
										<h3>{service.title}</h3>
										<p>{service.description}</p>
										<div className="svc-more">
											<div>
												{known && (
													<ul>
														{known.bullets.map((bullet) => (
															<li key={bullet}>{bullet}</li>
														))}
													</ul>
												)}
												<span className="svc-cta">Pedir orçamento</span>
											</div>
										</div>
									</div>
								</Link>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
