import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {getGallery, pick} from '@/content';
import {images} from '@/content/images';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import AboutHero from '@/components/sections/about/AboutHero';
import AboutProcess from '@/components/sections/about/AboutProcess';
import AboutProducts from '@/components/sections/about/AboutProducts';
import AboutServices from '@/components/sections/about/AboutServices';
import AboutShowroom from '@/components/sections/about/AboutShowroom';
import AboutStory from '@/components/sections/about/AboutStory';

type AboutPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: AboutPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});
	return pageMetadata({
		locale,
		path: 'about',
		title: t('pages.about.title'),
		description: t('pages.about.description'),
	});
}

export default async function AboutPage({params}: AboutPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'about'});

	/** The story photo is a real installation already described in the portfolio. */
	const storyItem = getGallery().find((item) => item.id === 'bamboo-living');
	const storyPhoto = storyItem
		? {
				src: storyItem.picture.image.src,
				width: storyItem.picture.image.width,
				height: storyItem.picture.image.height,
				alt: pick(locale, storyItem.picture.alt),
			}
		: undefined;

	const services = ['measure', 'custom', 'make', 'install', 'repair'].map((key) => ({
		title: t(`services.items.${key}.title`),
		text: t(`services.items.${key}.text`),
	}));

	const products = ['blinds', 'roller', 'plisse', 'rods', 'textiles', 'repair'].map((key) => ({
		title: t(`products.items.${key}.title`),
		text: t(`products.items.${key}.text`),
	}));

	const steps = ['measure', 'choose', 'make', 'install'].map((key) => ({
		title: t(`process.steps.${key}.title`),
		text: t(`process.steps.${key}.text`),
	}));

	return (
		<>
			<AboutHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
				metaCity={t('hero.metaCity')}
				metaAddress={t('hero.metaAddress')}
			/>
			<AboutStory
				kicker={t('story.kicker')}
				title={t('story.title')}
				body={t('story.body')}
				body2={t('story.body2')}
				photoCaption={t('story.photoCaption')}
				photo={storyPhoto}
			/>
			<AboutServices
				kicker={t('services.kicker')}
				title={t('services.title')}
				items={services}
			/>
			<AboutProducts
				kicker={t('products.kicker')}
				title={t('products.title')}
				items={products}
			/>
			<AboutProcess kicker={t('process.kicker')} title={t('process.title')} steps={steps} />
			<AboutShowroom
				kicker={t('showroom.kicker')}
				title={t('showroom.title')}
				text={t('showroom.text')}
				photo={{
					src: images.home.showroom.src,
					width: images.home.showroom.width,
					height: images.home.showroom.height,
					alt: t('showroom.photoAlt'),
				}}
				photoCaption={t('showroom.photoCaption')}
				callLabel={t('showroom.call')}
				contactsLabel={t('showroom.contacts')}
			/>
		</>
	);
}
