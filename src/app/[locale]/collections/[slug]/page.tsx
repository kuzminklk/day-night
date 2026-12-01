import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import {
	getCollection,
	getCollections,
	getGalleryByCategory,
	pick,
	type CollectionSlug,
	type GalleryCategory,
} from '@/content';
import CollectionHero from '@/components/sections/collections/CollectionHero';
import CollectionDetail from '@/components/sections/collections/CollectionDetail';
import RelatedWorks from '@/components/sections/collections/RelatedWorks';
import NextCollection from '@/components/sections/collections/NextCollection';
import CollectionCta from '@/components/sections/collections/CollectionCta';

type CollectionPageProps = {
	params: Promise<{locale: string; slug: string}>;
};

/** Which portfolio category illustrates each collection. */
const relatedCategory: Record<CollectionSlug, GalleryCategory> = {
	'bamboo-wood': 'bamboo-wood',
	'roller-blinds': 'roller-blinds',
	plisse: 'plisse-skylight',
	'curtain-rods': 'details',
};

export function generateStaticParams() {
	return getCollections().map((collection) => ({slug: collection.slug}));
}

/**
 * Only the four known collections exist. Unknown slugs are treated as unmatched
 * routes and rendered by src/app/global-not-found.tsx, which keeps the localized
 * 404 page working (see ADR 0008).
 */
export const dynamicParams = false;

export async function generateMetadata({params}: CollectionPageProps): Promise<Metadata> {
	const {locale: requested, slug} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const locale = requested as Locale;
	const collection = getCollection(slug);
	if (!collection) return {};

	return pageMetadata({
		locale,
		path: `collections/${collection.slug}`,
		title: pick(locale, collection.title),
		description: pick(locale, collection.description),
	});
}

export default async function CollectionPage({params}: CollectionPageProps) {
	const {locale: requested, slug} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();

	const locale = requested as Locale;
	const collection = getCollection(slug);
	if (!collection) notFound();

	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'collections'});
	const tCommon = await getTranslations({locale, namespace: 'common'});

	const collections = getCollections();
	const position = collections.findIndex((item) => item.slug === collection.slug);
	const next = collections[(position + 1) % collections.length] ?? collection;
	const related = getGalleryByCategory(relatedCategory[collection.slug]);

	return (
		<>
			<CollectionHero
				collection={collection}
				locale={locale}
				label={t('collectionLabel', {index: collection.index})}
				backLabel={tCommon('allCollections')}
			/>
			<CollectionDetail
				collection={collection}
				locale={locale}
				productsTitle={t('detail.productsTitle')}
				featuresTitle={t('detail.featuresTitle')}
				factsTitle={t('detail.factsTitle')}
			/>
			<RelatedWorks
				items={related}
				locale={locale}
				title={t('detail.relatedTitle')}
				galleryLabel={tCommon('toGallery')}
			/>
			<NextCollection collection={next} locale={locale} label={t('detail.next')} />
			<CollectionCta
				kicker={t('detail.ctaKicker')}
				title={t('detail.ctaTitle')}
				text={t('detail.ctaText')}
				callLabel={tCommon('call')}
				measurementLabel={tCommon('freeMeasurement')}
				phoneAria={tCommon('phoneAria')}
			/>
		</>
	);
}
