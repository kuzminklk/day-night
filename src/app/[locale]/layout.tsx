import type {Metadata, Viewport} from 'next';
import {Manrope, Playfair_Display} from 'next/font/google';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {buildBusinessJsonLd} from '@/lib/jsonld';
import {site} from '@/lib/site';
import SiteHeader from '@/components/layout/SiteHeader/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter/SiteFooter';
import {ThemeScript} from '@/components/theme/ThemeScript';
import '../globals.css';

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

const playfair = Playfair_Display({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700', '800', '900'],
	style: ['normal', 'italic'],
	variable: '--font-playfair',
	display: 'swap',
});

const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	weight: ['300', '400', '500', '600', '700'],
	variable: '--font-manrope',
	display: 'swap',
});

const ogLocales: Record<Locale, string> = {
	ru: 'ru_RU',
	be: 'be_BY',
	en: 'en_US',
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: [
		{media: '(prefers-color-scheme: light)', color: '#faf9f5'},
		{media: '(prefers-color-scheme: dark)', color: '#07070c'},
	],
	colorScheme: 'light dark',
};

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});
	const brand = (await getTranslations({locale, namespace: 'common'}))('brand');
	const title = t('title');
	const description = t('description');

	return {
		metadataBase: new URL(site.url),
		title: {default: title, template: `%s — ${brand}`},
		description,
		applicationName: site.name,
		formatDetection: {telephone: false, address: false, email: false},
		alternates: {
			canonical: `/${locale}`,
			languages: Object.fromEntries([
				...routing.locales.map((item) => [item, `/${item}`]),
				['x-default', `/${routing.defaultLocale}`],
			]),
		},
		openGraph: {
			type: 'website',
			siteName: site.name,
			title,
			description,
			url: `/${locale}`,
			locale: ogLocales[locale],
			alternateLocale: routing.locales.filter((item) => item !== locale).map((item) => ogLocales[item]),
			images: [
				{
					url: site.ogImage,
					width: site.ogImageWidth,
					height: site.ogImageHeight,
					alt: t('ogAlt'),
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [site.ogImage],
		},
		icons: {
			icon: [{url: '/icon.svg', type: 'image/svg+xml'}],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'a11y'});
	const messages = await getMessages({locale});
	const jsonLd = buildBusinessJsonLd(locale as Locale);

	return (
		<html
			lang={locale}
			className={`${playfair.variable} ${manrope.variable}`}
			suppressHydrationWarning
		>
			<head>
				<ThemeScript />
			</head>
			<body>
				<NextIntlClientProvider locale={locale} messages={messages}>
					<a className="skip-link" href="#main">
						{t('skip')}
					</a>
					<SiteHeader />
					<main id="main">{children}</main>
					<SiteFooter />
				</NextIntlClientProvider>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
				/>
			</body>
		</html>
	);
}
