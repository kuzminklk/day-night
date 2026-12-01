'use client';

import {useCallback, useEffect, useId, useRef, useState, type MouseEvent} from 'react';
import {createPortal} from 'react-dom';
import {usePathname} from '@/i18n/navigation';
import {Link} from '@/i18n/navigation';
import {Close, Instagram, Menu} from '@/components/ui/Icons';
import type {NavItem} from './PrimaryNav';
import LocaleSwitcher from './LocaleSwitcher';
import styles from './MobileMenu.module.css';

export type MobileMenuProps = {
	items: readonly NavItem[];
	/** Accessible name for the navigation, e.g. "Основная навигация". */
	navLabel: string;
	openLabel: string;
	closeLabel: string;
	/** Accessible name for the language switch inside the menu. */
	languageLabel: string;
	phone: string;
	phoneHref: string;
	phoneAria: string;
	address: string;
	instagramLabel: string;
	instagramHref: string;
};

/**
 * Full-screen mobile menu.
 *
 * Rendered by SiteHeader below the compact breakpoint. The trigger stays in the
 * header; the panel is portalled to <body> so the sticky header cannot clip it.
 * Behaviour: Escape closes, Tab stays inside the panel, focus returns to the
 * trigger, the page behind does not scroll and links close the menu.
 *
 * The open state remembers the pathname it was opened on, so a navigation made
 * from inside the panel (a link or the locale switcher) closes it without an
 * effect that would set state on every route change.
 */
export default function MobileMenu({
	items,
	navLabel,
	openLabel,
	closeLabel,
	languageLabel,
	phone,
	phoneHref,
	phoneAria,
	address,
	instagramLabel,
	instagramHref,
}: MobileMenuProps) {
	const pathname = usePathname();
	const currentPath = pathname ?? '/';
	const [openedAtPathname, setOpenedAtPathname] = useState<string | null>(null);
	const open = openedAtPathname !== null && openedAtPathname === currentPath;
	const triggerRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const panelId = useId();

	const close = useCallback(() => {
		setOpenedAtPathname(null);
		triggerRef.current?.focus();
	}, []);

	/* Scroll lock, initial focus, Escape and a simple focus trap. */
	useEffect(() => {
		if (!open) return;
		const root = document.documentElement;
		root.classList.add('no-scroll');
		const panel = panelRef.current;
		const getFocusable = () =>
			panel
				? Array.from(
						panel.querySelectorAll<HTMLElement>(
							'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
						),
					)
				: [];
		getFocusable()[0]?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				close();
				return;
			}
			if (event.key !== 'Tab') return;
			const nodes = getFocusable();
			if (nodes.length === 0) return;
			const first = nodes[0];
			const last = nodes[nodes.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('keydown', onKeyDown);
			root.classList.remove('no-scroll');
		};
	}, [open, close]);

	const openMenu = () => setOpenedAtPathname(currentPath);
	const toggleMenu = () => (open ? close() : openMenu());
	const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
		/* Same-page anchor: close explicitly, the route may not change. */
		event.currentTarget.blur();
		close();
	};

	return (
		<>
			<button
				ref={triggerRef}
				type="button"
				className={styles.trigger}
				aria-expanded={open}
				aria-controls={panelId}
				aria-label={open ? closeLabel : openLabel}
				onClick={toggleMenu}
			>
				{open ? <Close size={22} /> : <Menu size={22} />}
			</button>
			{open
				? createPortal(
						<div
							ref={panelRef}
							id={panelId}
							className={styles.panel}
							role="dialog"
							aria-modal="true"
							aria-label={navLabel}
						>
							<nav className={styles.nav} aria-label={navLabel}>
								<ul className={styles.list}>
									{items.map((item, index) => (
										<li key={item.href} className={styles.item}>
											<Link href={item.href} className={styles.link} onClick={handleLinkClick}>
												<span className={styles.index} aria-hidden="true">
													{String(index + 1).padStart(2, '0')}
												</span>
												<span>{item.label}</span>
											</Link>
										</li>
									))}
								</ul>
							</nav>

							<div className={styles.contact}>
								<a
									href={phoneHref}
									className={styles.phone}
									aria-label={phoneAria}
									onClick={handleLinkClick}
								>
									{phone}
								</a>
								<address className={styles.address}>{address}</address>
								<a
									href={instagramHref}
									className={`link-underline ${styles.instagram}`}
									target="_blank"
									rel="noopener noreferrer"
									onClick={() => close()}
								>
									<Instagram size={18} />
									<span>{instagramLabel}</span>
								</a>
								<div className={styles.locale}>
									<LocaleSwitcher label={languageLabel} />
								</div>
							</div>
						</div>,
						document.body,
					)
				: null}
		</>
	);
}
