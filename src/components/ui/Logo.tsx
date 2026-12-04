/**
 * «День Ночь» brand lockup, rebuilt after the salon's real illuminated signage:
 * a rising yellow sun above the day word, a blue crescent below the night word,
 * with «салон» set as a micro-eyebrow.
 *
 * The lockup is theme-responsive: the day theme lights the sun and prints the
 * night word in deep royal blue; the night theme dims the sun and makes the
 * night word glow with the blue-violet accent. Colours come from the logo
 * tokens in `src/styles/tokens.css`, so the change happens with the theme
 * transition and respects `prefers-reduced-motion` (no motion, only colour).
 *
 * The wordmark is localized for the active locale (AGENTS.md brand policy):
 * «День Ночь», «Дзень Ноч» and "Day Night" all set as the upper-case ДЕНЬ /
 * НОЧЬ words of the sign; the eyebrow label is «Салон» / "Salon". Callers pass
 * `brand` and `eyebrow` from the `common` message namespace; the fallbacks are
 * the Russian lockup for standalone documents such as the trilingual 404.
 *
 * Sizing is controlled from the parent via CSS custom properties:
 *   --logo-emblem, --logo-word-size, --logo-gap, --logo-secondary-size.
 *
 * Visual reference: docs/design/logo*.svg (print and social lockups).
 */

type LogoVariant = 'compact' | 'full' | 'mark';

/** Fallback wordmark for standalone documents (e.g. the trilingual 404). */
export const LOGO_WORDMARK = 'День Ночь';
/** Fallback eyebrow label; callers pass the localized `common.logoEyebrow`. */
export const LOGO_EYEBROW = 'Салон';

export type LogoProps = {
	/** Wordmark for the active locale, e.g. «День Ночь», «Дзень Ноч», "Day Night". */
	brand?: string;
	/** Eyebrow label above the day word in the full lockup, e.g. «Салон» / "Salon". */
	eyebrow?: string;
	/** Optional secondary line under the lockup, e.g. a descriptor. */
	secondary?: string;
	variant?: LogoVariant;
	className?: string;
};

export default function Logo({
	brand = LOGO_WORDMARK,
	eyebrow = LOGO_EYEBROW,
	secondary,
	variant = 'compact',
	className,
}: LogoProps) {
	const words = brand.trim().split(/\s+/);
	const day = words[0] ?? brand;
	const night = words[1] ?? '';

	return (
		<span
			className={['logo', `logo--${variant}`, className ?? ''].filter(Boolean).join(' ')}
			role={variant === 'mark' ? 'img' : undefined}
			aria-label={variant === 'mark' ? brand : undefined}
		>
			{variant === 'compact' ? (
				<>
					<Emblem className="logo__emblem" />
					<span className="logo__wordmark">
						<span className="logo__word logo__word--day">{day}</span>
						{night ? <span className="logo__word logo__word--night">{night}</span> : null}
					</span>
				</>
			) : variant === 'full' ? (
				<>
					<SunArc className="logo__arc logo__arc--sun" />
					<span className="logo__stacked">
						<span className="logo__eyebrow">{eyebrow}</span>
						<span className="logo__words">
							<span className="logo__word logo__word--day">{day}</span>
							{night ? <span className="logo__word logo__word--night">{night}</span> : null}
						</span>
					</span>
					<MoonArc className="logo__arc logo__arc--moon" />
				</>
			) : (
				<Emblem className="logo__emblem" />
			)}
			{secondary ? <span className="logo__secondary">{secondary}</span> : null}
		</span>
	);
}

type MarkProps = {className?: string};

/** Sun and crescent forming the sign's eye, used in the compact header lockup. */
function Emblem({className}: MarkProps) {
	return (
		<svg
			className={className}
			viewBox="0 0 120 96"
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			<g className="logo__sun" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
				<path d="M24 44A52 52 0 0 1 96 44" />
				<g className="logo__rays">
					<path d="M22.5 44 13.3 34.9" />
					<path d="M39.7 32.6 34.7 20.5" />
					<path d="M60 28.5v-13" />
					<path d="M80.3 32.6 85.3 20.5" />
					<path d="M97.5 44 106.7 34.9" />
				</g>
			</g>
			<g className="logo__moon" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
				<path d="M24 58A52 52 0 0 0 96 58" />
				<g className="logo__rays">
					<path d="M22.5 58 13.3 67.1" />
					<path d="M39.7 69.4 34.7 81.5" />
					<path d="M60 73.5v13" />
					<path d="M80.3 69.4 85.3 81.5" />
					<path d="M97.5 58 106.7 67.1" />
				</g>
			</g>
		</svg>
	);
}

/** Wide rising-sun arc for the full footer lockup. */
function SunArc({className}: MarkProps) {
	return (
		<svg
			className={className}
			viewBox="0 0 240 64"
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			<g className="logo__sun" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
				<path d="M28 58A130 130 0 0 1 212 58" />
				<g className="logo__rays">
					<path d="M35.8 49.5 25.5 37.2" />
					<path d="M75.2 26.7 69.7 11.7" />
					<path d="M120 18.8V2.8" />
					<path d="M164.8 26.7 170.3 11.7" />
					<path d="M204.2 49.5 214.5 37.2" />
				</g>
			</g>
		</svg>
	);
}

/** Wide crescent-and-rays arc below the full footer lockup. */
function MoonArc({className}: MarkProps) {
	return (
		<svg
			className={className}
			viewBox="0 0 240 68"
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			<g className="logo__moon" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
				<path d="M28 6A130 130 0 0 0 212 6" />
				<g className="logo__rays">
					<path d="M35.8 14.5 25.5 26.8" />
					<path d="M75.2 37.3 69.7 52.3" />
					<path d="M120 45.2v16" />
					<path d="M164.8 37.3 170.3 52.3" />
					<path d="M204.2 14.5 214.5 26.8" />
				</g>
			</g>
		</svg>
	);
}
