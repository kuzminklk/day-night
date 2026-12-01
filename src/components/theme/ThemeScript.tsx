import {PREFERS_DARK_QUERY, THEME_STORAGE_KEY} from './theme';

/**
 * Inline no-flash theme script.
 *
 * Rendered inside <head> by src/app/[locale]/layout.tsx, it runs before the
 * first paint and:
 *   1. marks the document as JavaScript-enabled (`.js`), which is what arms the
 *      `.reveal` animation states in base.css (without JS the content is visible);
 *   2. applies the stored theme, or the operating-system preference when the
 *      visitor has never picked a theme explicitly;
 *   3. syncs `color-scheme` so native scrollbars and form controls match.
 *
 * Keep this script dependency-free, synchronous and small: it blocks painting.
 */
const script = `(function(){var root=document.documentElement;root.classList.add('js');var theme='light';try{var stored=window.localStorage.getItem(${JSON.stringify(
	THEME_STORAGE_KEY,
)});if(stored==='light'||stored==='dark'){theme=stored;}else if(window.matchMedia&&window.matchMedia(${JSON.stringify(
	PREFERS_DARK_QUERY,
)}).matches){theme='dark';}}catch(error){}root.dataset.theme=theme;root.style.colorScheme=theme;})();`;

export function ThemeScript() {
	return <script dangerouslySetInnerHTML={{__html: script}} />;
}
