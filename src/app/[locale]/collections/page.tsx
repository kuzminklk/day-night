import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import CollectionsIndex from '@/components/sections/collections/CollectionsIndex';

type CollectionsPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: CollectionsPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'collections'});

	return pageMetadata({
		locale,
		path: 'collections',
		title: t('meta.title'),
		description: t('meta.description'),
	});
}

export default async function CollectionsPage({params}: CollectionsPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();

	const locale = requested as Locale;
	setRequestLocale(locale);

	return <CollectionsIndex locale={locale} />;
}
