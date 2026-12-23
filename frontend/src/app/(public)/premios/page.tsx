import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import PageHero from '@/components/ui/PageHero';
import fenavist2011 from '@/assets/images/certificates/fenavist-2011.jpg';
import sindesp2006 from '@/assets/images/certificates/sindesp-2006.jpg';
import maioresDf2012 from '@/assets/images/certificates/maiores-df-2012.jpg';
import maioresDf2011 from '@/assets/images/certificates/maiores-df-2011.jpg';
import professoresFrances2009 from '@/assets/images/certificates/professores-frances-2009.jpg';
import transito2002 from '@/assets/images/certificates/transito-2002.jpg';

export const metadata: Metadata = {
	title: 'Prêmios e certificados – Soberana Segurança e Vigilância',
	description: 'Conheça os prêmios, certificados e reconhecimentos da Soberana Segurança e Vigilância ao longo de sua trajetória.',
};

interface AwardItem {
	title: string;
	desc: string;
}

interface CertificateItem extends AwardItem {
	year: string;
	photo: StaticImageData;
}

const AWARDS: AwardItem[] = [
	{
		title: 'Excelência Empresarial',
		desc: 'Eleita empresa destaque por excelência e qualidade em serviços prestados e produtos comercializados na área de segurança.',
	},
	{
		title: 'Colaborador Benemérito',
		desc: 'Reconhecimento concedido pela Subsecretaria do Sistema de Defesa Civil do Distrito Federal pelos relevantes serviços prestados ao Sistema de Defesa Civil do DF.',
	},
];

// Each text says only what is written on the document. Scans come from the company's previous site.
const CERTIFICATES: CertificateItem[] = [
	{
		year: '2011',
		title: 'Prêmio Mérito em Serviço, categoria Prata',
		desc: 'Concedido pela Fenavist por quinze anos de atividade em segurança privada sob o mesmo CNPJ.',
		photo: fenavist2011,
	},
	{
		year: '2006',
		title: 'Certificado de reconhecimento do Sindesp-DF',
		desc: 'Pela colaboração como empresa filiada ao sindicato, com registro de 1998.',
		photo: sindesp2006,
	},
	{
		year: '2012',
		title: 'Maiores do DF',
		desc: 'Reconhecida pelo Jornal de Brasília como uma das mais importantes contribuintes de ICMS/ISS do Distrito Federal.',
		photo: maioresDf2012,
	},
	{
		year: '2011',
		title: 'Maiores do DF, apoiadora',
		desc: 'Apoiou o evento que homenageia os mais importantes contribuintes do Distrito Federal.',
		photo: maioresDf2011,
	},
	{
		year: '2009',
		title: 'XVII Congresso Brasileiro dos Professores de Francês',
		desc: 'Participou do evento, realizado no Centro de Convenções Ulysses Guimarães e na Universidade de Brasília.',
		photo: professoresFrances2009,
	},
	{
		year: '2002',
		title: '1º Congresso Brasileiro de Municipalização do Trânsito',
		desc: 'Participou do evento. Certificado emitido por comissão especial da Câmara dos Deputados.',
		photo: transito2002,
	},
];

export default function PremiosPage() {
	return (
		<>
			<PageHero eyebrow="Reconhecimento" title="Prêmios e certificados" />
			<main className="page-narrow page-narrow-cards">
				<p className="page-intro">
					Prêmios, certificados e participações que marcam a trajetória da Soberana desde 1996.
				</p>

				<section className="page-block">
					<h2>Prêmios</h2>
					<ul className="info-grid info-grid-2">
						{AWARDS.map((award) => (
							<li key={award.title} className="info-card">
								<h3>{award.title}</h3>
								<p>{award.desc}</p>
							</li>
						))}
					</ul>
				</section>

				<section className="page-block">
					<h2>Certificados</h2>
					<ul className="info-grid info-grid-3">
						{CERTIFICATES.map((item) => (
							<li key={`${item.title}-${item.year}`} className="info-card">
								<a className="cert-photo" href={item.photo.src} target="_blank" rel="noopener noreferrer">
									<Image
										src={item.photo}
										alt={`Ampliar o certificado: ${item.title}, ${item.year}`}
										fill
										sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
									/>
								</a>
								<h3>{item.title}</h3>
								<p className="info-sub">{item.year}</p>
								<p>{item.desc}</p>
							</li>
						))}
					</ul>
				</section>
			</main>
		</>
	);
}
