import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {pick} from '@/content';
import {images} from '@/content/images';
import {salon} from '@/content/salon';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import ContactsDetails from '@/components/sections/contacts/ContactsDetails';
import ContactsHero from '@/components/sections/contacts/ContactsHero';
import ContactsVisit from '@/components/sections/contacts/ContactsVisit';

type ContactsPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: ContactsPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});
	return pageMetadata({
		locale,
		path: 'contacts',
		title: t('pages.contacts.title'),
		description: t('pages.contacts.description'),
	});
}

export default async function ContactsPage({params}: ContactsPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const [t, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'contacts'}),
		getTranslations({locale, namespace: 'common'}),
	]);

	return (
		<>
			<ContactsHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
			/>
			<ContactsDetails
				kicker={t('details.kicker')}
				address={pick(locale, salon.address)}
				addressLabel={t('details.addressLabel')}
				phoneLabel={t('details.phoneLabel')}
				instagramLabel={t('details.instagramLabel')}
				unpLabel={t('details.unpLabel')}
				externalLabel={t('details.external')}
				photo={{
					src: images.home.showroom.src,
					width: images.home.showroom.width,
					height: images.home.showroom.height,
					alt: t('hero.photoAlt'),
				}}
				photoCaption={t('hero.photoCaption')}
				mapCta={t('details.mapCta')}
				instagramCta={t('details.instagramCta')}
				callLabel={tCommon('call')}
				visitNote={tCommon('visitNote')}
			/>
			<ContactsVisit
				kicker={t('visit.kicker')}
				title={t('visit.title')}
				text={t('visit.text')}
				callLabel={t('visit.call')}
			/>
		</>
	);
}
