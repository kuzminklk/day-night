import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {redirect} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import HomeHero from '@/components/sections/home/HomeHero/HomeHero';
import HomeMarquee from '@/components/sections/home/HomeMarquee/HomeMarquee';
import HomeManifesto from '@/components/sections/home/HomeManifesto/HomeManifesto';
import HomeCollections from '@/components/sections/home/HomeCollections/HomeCollections';
import HomeConcept from '@/components/sections/home/HomeConcept/HomeConcept';
import HomeProcess from '@/components/sections/home/HomeProcess/HomeProcess';
import HomeGalleryPreview from '@/components/sections/home/HomeGalleryPreview/HomeGalleryPreview';
import HomeInstagram from '@/components/sections/home/HomeInstagram/HomeInstagram';
import HomeShowroom from '@/components/sections/home/HomeShowroom/HomeShowroom';

interface HomePageProps {
	params: Promise<{locale: string}>;
}

/**
 * The showcase page: hero, product ribbon, salon manifesto, collections,
 * the day/night diptych, process, work preview, Instagram feed and showroom.
 * Server components only — the page ships no client JavaScript of its own.
 */
export default async function HomePage({params}: HomePageProps) {
	const {locale} = await params;
	// The locale layout generates only ru/be/en, so this is defence in depth for
	// a future routing change; an unknown value must never reach the content.
	if (!hasLocale(routing.locales, locale)) redirect(`/${routing.defaultLocale}`);
	setRequestLocale(locale);

	const activeLocale = locale as Locale;

	return (
		<>
			<HomeHero locale={activeLocale} />
			<HomeMarquee locale={activeLocale} />
			<HomeManifesto locale={activeLocale} />
			<HomeCollections locale={activeLocale} />
			<HomeConcept locale={activeLocale} />
			<HomeProcess locale={activeLocale} />
			<HomeGalleryPreview locale={activeLocale} />
			<HomeInstagram locale={activeLocale} />
			<HomeShowroom locale={activeLocale} />
		</>
	);
}
