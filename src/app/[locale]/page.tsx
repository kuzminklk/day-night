import {setRequestLocale} from 'next-intl/server';

interface HomePageProps {
	params: Promise<{locale: string}>;
}

/** Placeholder home page — replaced by the home-page task. */
export default async function HomePage({params}: HomePageProps) {
	const {locale} = await params;
	setRequestLocale(locale);

	return <div style={{minHeight: '60vh'}} />;
}
