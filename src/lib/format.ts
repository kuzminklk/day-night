import type {Locale} from '@/i18n/routing';

const localeTags: Record<Locale, string> = {
	ru: 'ru-RU',
	be: 'be-BY',
	en: 'en-GB',
};

/** Intl tag for a content locale. Belarusian falls back to Russian formatting rules. */
export function intlTag(locale: Locale): string {
	return localeTags[locale];
}

/** Format a date (ISO `YYYY-MM-DD`) for a locale. */
export function formatDate(locale: Locale, isoDate: string): string {
	return new Intl.DateTimeFormat(intlTag(locale), {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Europe/Minsk',
	}).format(new Date(`${isoDate}T12:00:00Z`));
}

/** Format a price in Belarusian roubles. */
export function formatPrice(locale: Locale, amount: number): string {
	return new Intl.NumberFormat(intlTag(locale), {
		style: 'currency',
		currency: 'BYN',
		maximumFractionDigits: 2,
	}).format(amount);
}
