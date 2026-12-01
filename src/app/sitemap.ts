import type {MetadataRoute} from 'next';
import {collections} from '@/content/collections';
import {locales} from '@/i18n/routing';
import {site} from '@/lib/site';

const routes = ['', '/collections', '/gallery', '/about', '/contacts'];

export default function sitemap(): MetadataRoute.Sitemap {
	return locales.flatMap((locale) => [
		...routes.map((route) => ({
			url: `${site.url}/${locale}${route}`,
			lastModified: new Date(),
			changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
			priority: route === '' ? 1 : 0.7,
		})),
		...collections.map((collection) => ({
			url: `${site.url}/${locale}/collections/${collection.slug}`,
			lastModified: new Date(),
			changeFrequency: 'monthly' as const,
			priority: 0.6,
		})),
	]);
}
