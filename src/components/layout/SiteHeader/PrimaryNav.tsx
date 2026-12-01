'use client';

import {Link, usePathname} from '@/i18n/navigation';
import styles from './PrimaryNav.module.css';

export type NavItem = {
	href: string;
	label: string;
};

export type PrimaryNavProps = {
	items: readonly NavItem[];
	/** Accessible name for the <nav>, e.g. "Основная навигация". */
	label: string;
	className?: string;
};

function isActivePath(pathname: string, href: string) {
	if (href === '/') return pathname === '/';
	return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Desktop primary navigation. A client island so the current page can be marked
 * with aria-current and the accent underline without turning the whole header
 * into a client component.
 */
export default function PrimaryNav({items, label, className}: PrimaryNavProps) {
	const pathname = usePathname();
	const current = pathname ?? '/';

	return (
		<nav className={[styles.primaryNav, className].filter(Boolean).join(' ')} aria-label={label}>
			<ul className={styles.list}>
				{items.map((item) => {
					const active = isActivePath(current, item.href);
					return (
						<li key={item.href} className={styles.item}>
							<Link
								href={item.href}
								aria-current={active ? 'page' : undefined}
								className={[styles.link, active ? styles.active : ''].filter(Boolean).join(' ')}
							>
								{item.label}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
