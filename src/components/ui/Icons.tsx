import type {ReactNode} from 'react';

/**
 * Small stroke icon set for the site shell and section components.
 *
 * Every icon inherits `currentColor`, is 24×24 with a 1.5 px stroke, and is
 * decorative by default (`aria-hidden`). Pass `title` only when the icon is the
 * sole accessible content, which is rare: prefer visible text or an aria-label
 * on the interactive parent.
 */

export type IconProps = {
	/** Rendered size in px; the viewBox stays 24×24. Defaults to 20. */
	size?: number;
	className?: string;
	/** Accessible name. When omitted the icon is hidden from assistive tech. */
	title?: string;
};

type IconBaseProps = IconProps & {
	children: ReactNode;
	strokeWidth?: number;
};

function IconBase({size = 20, className, title, children, strokeWidth = 1.5}: IconBaseProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={strokeWidth}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			role={title ? 'img' : undefined}
			aria-hidden={title ? undefined : true}
			focusable="false"
		>
			{title ? <title>{title}</title> : null}
			{children}
		</svg>
	);
}

export function Sun(props: IconProps) {
	return (
		<IconBase {...props}>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
		</IconBase>
	);
}

export function Moon(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" />
		</IconBase>
	);
}

/** Long editorial arrow, e.g. "SEE MORE →". */
export function ArrowRight(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="M3 12h17M14 6l6 6-6 6" />
		</IconBase>
	);
}

export function ArrowUpRight(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="M6 18 18 6M8 6h10v10" />
		</IconBase>
	);
}

export function Phone(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
		</IconBase>
	);
}

export function Instagram(props: IconProps) {
	return (
		<IconBase {...props}>
			<rect x="2.5" y="2.5" width="19" height="19" rx="5" />
			<circle cx="12" cy="12" r="4.2" />
			<circle cx="17.4" cy="6.6" r="0.75" fill="currentColor" stroke="none" />
		</IconBase>
	);
}

/** Two hairline rules, echoing the reference's minimal menu affordance. */
export function Menu(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="M3 8.5h18M3 15.5h18" />
		</IconBase>
	);
}

export function Close(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="M5 5l14 14M19 5 5 19" />
		</IconBase>
	);
}

export function ChevronDown(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="m6 9 6 6 6-6" />
		</IconBase>
	);
}

export function ChevronRight(props: IconProps) {
	return (
		<IconBase {...props}>
			<path d="m9 6 6 6-6 6" />
		</IconBase>
	);
}
