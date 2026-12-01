'use client';

import {
	useCallback,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
	type CSSProperties,
} from 'react';
import {createPortal} from 'react-dom';
import {
	PREFERS_DARK_QUERY,
	REDUCED_MOTION_QUERY,
	THEME_CHANGE_EVENT,
	THEME_STORAGE_KEY,
	getServerThemeSnapshot,
	getThemeSnapshot,
	subscribeTheme,
	type Theme,
} from './theme';
import styles from './BlindsThemeSwitcher.module.css';

/**
 * Number of horizontal blind slats in the full-screen wipe.
 * Keep WIPE_SLATS, COVER_MS, REVEAL_MS and STAGGER_MS in sync with the matching
 * custom properties and keyframes in BlindsThemeSwitcher.module.css.
 */
const WIPE_SLATS = 7;
const COVER_MS = 380;
const REVEAL_MS = 340;
const STAGGER_MS = 26;

type WipePhase = 'idle' | 'covering' | 'revealing';

export type BlindsThemeSwitcherProps = {
	/** Accessible name, e.g. "Переключить тему: день или ночь". */
	label: string;
	/** Localised name of the day theme, used as the hover tooltip. */
	lightLabel: string;
	/** Localised name of the night theme, used as the hover tooltip. */
	darkLabel: string;
	className?: string;
};

/**
 * Blinds-style day/night theme switch.
 *
 * A miniature window with slats and a sun→moon cue is the switch itself.
 * Pressing it closes a full-screen blind over the page, swaps the theme while
 * the screen is covered, then retracts the blind — unless the visitor asked for
 * reduced motion, in which case the theme changes instantly.
 *
 * Behaviour and acceptance criteria: docs/specs/theme-switcher.md.
 */
export default function BlindsThemeSwitcher({
	label,
	lightLabel,
	darkLabel,
	className,
}: BlindsThemeSwitcherProps) {
	const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
	const [phase, setPhase] = useState<WipePhase>('idle');
	const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

	const clearTimers = useCallback(() => {
		for (const timer of timers.current) clearTimeout(timer);
		timers.current = [];
	}, []);

	const applyTheme = useCallback((next: Theme, persist = true) => {
		const root = document.documentElement;
		root.dataset.theme = next;
		root.style.colorScheme = next;
		if (persist) {
			try {
				window.localStorage.setItem(THEME_STORAGE_KEY, next);
			} catch {
				/* Private mode: the theme still applies for this visit. */
			}
		}
		window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, {detail: {theme: next}}));
	}, []);

	/* Follow the OS preference only while the visitor has not chosen a theme. */
	useEffect(() => {
		const schemeQuery = window.matchMedia(PREFERS_DARK_QUERY);
		const onSchemeChange = (event: MediaQueryListEvent) => {
			let stored: string | null = null;
			try {
				stored = window.localStorage.getItem(THEME_STORAGE_KEY);
			} catch {
				stored = null;
			}
			if (stored === 'light' || stored === 'dark') return;
			applyTheme(event.matches ? 'dark' : 'light', false);
		};

		/* Keep other tabs in sync without persisting the value again. */
		const onStorage = (event: StorageEvent) => {
			if (event.key !== THEME_STORAGE_KEY) return;
			applyTheme(event.newValue === 'dark' ? 'dark' : 'light', false);
		};

		schemeQuery.addEventListener('change', onSchemeChange);
		window.addEventListener('storage', onStorage);
		return () => {
			schemeQuery.removeEventListener('change', onSchemeChange);
			window.removeEventListener('storage', onStorage);
		};
	}, [applyTheme]);

	useEffect(() => clearTimers, [clearTimers]);

	const toggle = useCallback(() => {
		if (phase !== 'idle') return;
		const next: Theme = getThemeSnapshot() === 'dark' ? 'light' : 'dark';

		if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
			applyTheme(next);
			return;
		}

		setPhase('covering');
		const coverDone = COVER_MS + STAGGER_MS * (WIPE_SLATS - 1);
		const revealDone = coverDone + REVEAL_MS + STAGGER_MS * (WIPE_SLATS - 1) + 80;

		timers.current.push(
			setTimeout(() => {
				applyTheme(next);
				setPhase('revealing');
			}, coverDone),
			setTimeout(() => setPhase('idle'), revealDone),
		);
	}, [phase, applyTheme]);

	const isDark = theme === 'dark';

	const overlay =
		phase === 'idle'
			? null
			: createPortal(
					<div className={styles.wipe} data-phase={phase} aria-hidden="true">
						{Array.from({length: WIPE_SLATS}, (_, index) => (
							<span
								key={index}
								className={styles.slat}
								style={{'--slat': index} as CSSProperties}
							/>
						))}
					</div>,
					document.body,
				);

	return (
		<>
			<button
				type="button"
				role="switch"
				aria-checked={isDark}
				aria-label={label}
				title={isDark ? lightLabel : darkLabel}
				className={[styles.switcher, className].filter(Boolean).join(' ')}
				onClick={toggle}
			>
				<span className={styles.window} aria-hidden="true">
					<span className={styles.sun} />
					<span className={styles.moon} />
					<span className={styles.slats}>
						{Array.from({length: 4}, (_, index) => (
							<span
								key={index}
								className={styles.slatBar}
								style={{'--bar': index} as CSSProperties}
							/>
						))}
					</span>
				</span>
			</button>
			{overlay}
		</>
	);
}
