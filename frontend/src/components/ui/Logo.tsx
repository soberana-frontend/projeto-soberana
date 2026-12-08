import soberanaLogo from '@/assets/logos/soberana-logo.svg';
import soberanaLogoCompact from '@/assets/logos/soberana-logo-compact.svg';

interface LogoProps {
	variant?: 'default' | 'light' | 'white';
	className?: string;
	/** Below 1024px show only the crown and name, since the tagline is unreadable at header size. */
	responsive?: boolean;
}

export default function Logo({ variant = 'default', className = '', responsive = false }: LogoProps) {
	const full = soberanaLogo.src || soberanaLogo;
	const img = (
		<img
			src={responsive ? soberanaLogoCompact.src || soberanaLogoCompact : full}
			alt="Soberana Segurança e Vigilância"
			className={`logo-img ${className}`.trim()}
		/>
	);

	if (!responsive) return img;

	return (
		<picture>
			<source media="(min-width: 1024px)" srcSet={full} />
			{img}
		</picture>
	);
}
