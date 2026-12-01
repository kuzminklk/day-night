import type {Metadata} from 'next';
import {routing, type Locale} from '@/i18n/routing';

/**
 * Builds complete per-page metadata: localised title/description, canonical URL,
 * `hreflang` alternates (all locales plus `x-default`) and Open Graph URL.
 *
 * `path` is the route below the locale, e.g. '' for the home page,
 * 'collections' or 'collections/bamboo-wood'.
 */
export function pageMetadata({
	locale,
	path,
	title,
	description,
}: {
	locale: Locale;
	path: string;
	title: string;
	description: string;
}): Metadata {
	const suffix = path ? `/${path}` : '';
	const url = `/${locale}${suffix}`;
	const languages = Object.fromEntries([
		...routing.locales.map((item) => [item, `/${item}${suffix}`]),
		['x-default', `/${routing.defaultLocale}${suffix}`],
	]);

	return {
		title,
		description,
		alternates: {canonical: url, languages},
		openGraph: {
			url,
			title,
			description,
		},
	};
}
