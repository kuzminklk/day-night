import type {Localized} from './types';

/**
 * Salon facts captured from the salon's public Instagram profile
 * (https://www.instagram.com/day_night_volkovysk/) and its posts.
 * See docs/content/sources.md. Do not invent values here.
 */
export const salon = {
	/** The brand is a proper noun and stays in Russian in all locales. */
	name: 'День Ночь',
	nameEn: 'Day Night',
	/** Localised brand used in running copy, metadata and structured data. */
	nameLocalized: {
		ru: 'День Ночь',
		be: 'Дзень Ноч',
		en: 'Day Night',
	} satisfies Localized,
	legalName: 'Салон «День Ночь»',
	unp: '590112702',
	phone: '+375 29 786 19 56',
	phoneHref: 'tel:+375297861956',
	instagram: 'https://www.instagram.com/day_night_volkovysk/',
	city: {
		ru: 'Волковыск',
		be: 'Ваўкавыск',
		en: 'Volkovysk',
	} satisfies Localized,
	address: {
		ru: 'ул. Ленина 4, Волковыск',
		be: 'вул. Леніна 4, Ваўкавыск',
		en: '4 Lenina St, Volkovysk',
	} satisfies Localized,
	addressFull: {
		ru: 'Волковыск, ул. Ленина 4',
		be: 'Ваўкавыск, вул. Леніна 4',
		en: '4 Lenina St, Volkovysk, Belarus',
	} satisfies Localized,
	mapHref: 'https://www.google.com/maps/search/?api=1&query=Волковыск%2C%20улица%20Ленина%204',
	instagramHandle: '@day_night_volkovysk',
} as const;

export type Salon = typeof salon;
