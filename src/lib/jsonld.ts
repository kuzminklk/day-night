import {salon} from '@/content/salon';
import {site} from './site';
import type {Locale} from '@/i18n/routing';

/**
 * Structured data for the local business. Type `HomeGoodsStore` fits a salon
 * that sells window textiles and blind systems from its showroom.
 */
export function buildBusinessJsonLd(locale: Locale) {
	const address = salon.address[locale];
	const [street, city] = address.split(', ');
	const businessName = salon.nameLocalized[locale];

	return {
		'@context': 'https://schema.org',
		'@type': 'HomeGoodsStore',
		'@id': `${site.url}/#business`,
		name: businessName,
		description:
			locale === 'ru'
				? 'Салон штор, карнизов и жалюзи в Волковыске.'
				: locale === 'be'
					? 'Салон штор, карнізаў і жалюзі ў Ваўкавыску.'
					: 'Curtains, curtain rods and blinds salon in Volkovysk.',
		url: `${site.url}/${locale}`,
		telephone: salon.phone,
		image: `${site.url}${site.ogImages[locale]}`,
		address: {
			'@type': 'PostalAddress',
			streetAddress: street,
			addressLocality: city,
			addressCountry: 'BY',
		},
		sameAs: [salon.instagram],
		currenciesAccepted: 'BYN',
		priceRange: '$$',
	};
}
