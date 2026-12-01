/**
 * «День Ночь» wordmark and blinds/sun-moon mark.
 *
 * AGENTS.md brand policy: the wordmark stays the Russian «День Ночь» on every
 * locale (it is a logotype, not translated copy); running copy and legal/contact
 * strings use the localised brand from `common.brand`. The last word is set in
 * Playfair Display italic, echoing the day (upright) / night (italic) idea.
 *
 * Sizing is controlled from the parent via CSS custom properties:
 *   --logo-mark, --logo-word-size, --logo-gap, --logo-secondary-size.
 *
 * Visual reference: docs/design/logo.svg (the full lockup asset for print,
 * social and e-mail use). This component renders the same geometry with live
 * text so that it stays crisp.
 */

type LogoVariant = 'compact' | 'full' | 'mark';

/** The wordmark is always the Russian logotype (AGENTS.md brand policy). */
export const LOGO_WORDMARK = 'День Ночь';

export type LogoProps = {
	/** Wordmark override. Defaults to the fixed Russian logotype. */
	brand?: string;
	/** Optional secondary line under the wordmark, e.g. a descriptor. */
	secondary?: string;
	variant?: LogoVariant;
	className?: string;
};

export default function Logo({
	brand = LOGO_WORDMARK,
	secondary,
	variant = 'compact',
	className,
}: LogoProps) {
	const words = brand.trim().split(/\s+/);
	const primary = words.length > 1 ? words.slice(0, -1).join(' ') : brand.trim();
	const accent = words.length > 1 ? words[words.length - 1] : '';

	return (
		<span
			className={['logo', variant === 'full' ? 'logo--full' : '', className ?? '']
				.filter(Boolean)
				.join(' ')}
		>
			<LogoMark />
			{variant === 'mark' ? null : (
				<span className="logo__text">
					<span className="logo__wordmark">
						<span className="logo__word">{primary}</span>
						{accent ? <span className="logo__word logo__word--accent">{accent}</span> : null}
					</span>
					{secondary ? <span className="logo__secondary">{secondary}</span> : null}
				</span>
			)}
		</span>
	);
}

/** Blinds window with a sun and a crescent moon. Decorative: hidden from AT. */
function LogoMark() {
	return (
		<svg
			className="logo__mark"
			viewBox="0 0 84 84"
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			<rect
				x="7"
				y="7"
				width="70"
				height="70"
				fill="none"
				stroke="currentColor"
				strokeWidth="3.2"
			/>
			<path d="M7 30H77" fill="none" stroke="currentColor" strokeWidth="3.2" />
			<path d="M7 50H77" fill="none" stroke="currentColor" strokeWidth="3.2" />
			<circle cx="24" cy="18.5" r="5.2" fill="currentColor" />
			<path
				d="M24 11.1v-1.6M29.23 13.27l1.13-1.13M31.4 18.5H33M29.23 23.73l1.13 1.13M24 25.9v1.6M18.77 23.73l-1.13 1.13M16.6 18.5H15M18.77 13.27l-1.13-1.13"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
			<path
				d="M57.64 58.41A6.6 6.6 0 0 0 64.48 66.23A5.2 5.2 0 0 1 57.64 58.41Z"
				fill="currentColor"
			/>
		</svg>
	);
}
