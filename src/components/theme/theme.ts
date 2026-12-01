/**
 * Theme contract shared by the no-flash inline script and the interactive
 * blinds switcher. Kept free of imports so the values can be inlined into the
 * pre-paint script safely.
 */

export type Theme = 'light' | 'dark';

/** localStorage key that remembers the visitor's explicit choice. */
export const THEME_STORAGE_KEY = 'daynight-theme';

/** Window event emitted whenever the active theme changes. */
export const THEME_CHANGE_EVENT = 'daynight:theme-change';

/** Media query used to keep the site in sync with the operating system. */
export const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';

/** Media query for visitors who asked for less motion. */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function isTheme(value: unknown): value is Theme {
	return value === 'light' || value === 'dark';
}

/** Current theme read from the <html data-theme> attribute set before paint. */
export function getThemeSnapshot(): Theme {
	if (typeof document === 'undefined') return 'light';
	return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/** Server/hydration snapshot: the site defaults to the light "day" theme. */
export function getServerThemeSnapshot(): Theme {
	return 'light';
}

/**
 * Subscribe to theme changes. Every theme write goes through applyTheme() in
 * BlindsThemeSwitcher, which dispatches THEME_CHANGE_EVENT.
 */
export function subscribeTheme(onChange: () => void): () => void {
	window.addEventListener(THEME_CHANGE_EVENT, onChange);
	return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}
