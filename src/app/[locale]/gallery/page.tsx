import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {getGallery, pick} from '@/content';
import type {GalleryCategory} from '@/content/types';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import GalleryCta from '@/components/sections/gallery/GalleryCta';
import GalleryHero from '@/components/sections/gallery/GalleryHero';
import GalleryShowcase from '@/components/sections/gallery/GalleryShowcase';
import type {GalleryCard} from '@/components/sections/gallery/types';

type GalleryPageProps = {
	params: Promise<{locale: string}>;
};

const CATEGORY_LABEL_KEY: Record<GalleryCategory, string> = {
	'bamboo-wood': 'bambooWood',
	'roller-blinds': 'rollerBlinds',
	'plisse-skylight': 'plisseSkylight',
	details: 'details',
};

export async function generateMetadata({params}: GalleryPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});
	return pageMetadata({
		locale,
		path: 'gallery',
		title: t('pages.gallery.title'),
		description: t('pages.gallery.description'),
	});
}

export default async function GalleryPage({params}: GalleryPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const [t, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'gallery'}),
		getTranslations({locale, namespace: 'common'}),
	]);

	const items = getGallery();

	const cards: GalleryCard[] = items.map((item) => ({
		id: item.id,
		src: item.picture.image.src,
		width: item.picture.image.width,
		height: item.picture.image.height,
		alt: pick(locale, item.picture.alt),
		title: pick(locale, item.title),
		caption: pick(locale, item.caption),
		category: item.category,
		categoryLabel: t(`filters.${CATEGORY_LABEL_KEY[item.category]}`),
		instagramUrl: item.instagramCode
			? `https://www.instagram.com/p/${item.instagramCode}/`
			: undefined,
	}));

	return (
		<>
			<GalleryHero
				kicker={t('kicker')}
				title={t('title')}
				lead={t('lead')}
				count={t('count', {count: items.length})}
				sourceNote={t('sourceNote')}
			/>
			<GalleryShowcase
				items={cards}
				filters={{
					sectionTitle: t('filters.sectionTitle'),
					ariaLabel: t('filters.ariaLabel'),
					legend: t('filters.legend'),
					all: t('filters.all'),
					categories: {
						'bamboo-wood': t('filters.bambooWood'),
						'roller-blinds': t('filters.rollerBlinds'),
						'plisse-skylight': t('filters.plisseSkylight'),
						details: t('filters.details'),
					},
					result: String(t.raw('filters.result')),
				}}
				card={{open: String(t.raw('card.open'))}}
				lightbox={{
					dialogLabel: t('lightbox.dialogLabel'),
					close: t('lightbox.close'),
					prev: t('lightbox.prev'),
					next: t('lightbox.next'),
					counter: String(t.raw('lightbox.counter')),
					instagram: t('lightbox.instagram'),
					external: t('lightbox.external'),
					hint: t('lightbox.hint'),
				}}
			/>
			<GalleryCta
				kicker={t('cta.kicker')}
				title={t('cta.title')}
				text={t('cta.text')}
				callLabel={tCommon('call')}
				collectionsLabel={t('cta.collections')}
			/>
		</>
	);
}
