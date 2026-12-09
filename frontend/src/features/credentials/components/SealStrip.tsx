// Credential seals: centered text over a large, faint drawing used as a watermark.
// Original artwork: never the official Polícia Federal coat of arms or any
// organization's emblem (see docs/superpowers/specs/2026-12-08-seal-emblems-design.md).

// Shield with a star cut out (even-odd fill)
const SHIELD =
	'M60 4L110 20V58C110 90 88 112 60 124C32 112 10 90 10 58V20Z ' +
	'M60 34l7.8 16 17.6 2.6-12.7 12.4 3 17.5L60 74.2 44.3 82.5l3-17.5-12.7-12.4 17.6-2.6z';

// Building with a pediment, columns and a flag
const PORTICO =
	'M58 4h4v22h-4z M62 4h18l-4 5 4 5H62z ' +
	'M6 46L60 24l54 22z M6 50h108v12H6z ' +
	'M14 66h10v40H14z M38 66h10v40H38z M72 66h10v40H72z M96 66h10v40H96z ' +
	'M2 110h116v10H2z';

const SEALS = [
	{ title: 'Autorizada pela Polícia Federal', detail: 'Segurança privada regularizada', mark: SHIELD },
	{ title: 'Missões diplomáticas', detail: 'Embaixadas e eventos internacionais', mark: PORTICO },
];

export default function SealStrip() {
	return (
		<section className="seals" aria-label="Selos e credenciais">
			<div className="w">
				<ul className="seals-list">
					{SEALS.map((seal) => (
						<li key={seal.title} className="seal">
							<svg className="seal-mark" viewBox="0 0 120 128" aria-hidden="true">
								<path d={seal.mark} fillRule="evenodd" />
							</svg>
							<strong>{seal.title}</strong>
							<small>{seal.detail}</small>
						</li>
					))}
				</ul>
				<a className="seals-more" href="/premios">
					Ver prêmios e certificações →
				</a>
			</div>
		</section>
	);
}
