import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';

export default async function NotFoundPage() {
	const t = await getTranslations('common');

	return (
		<section style={{padding: '20vh 8vw'}}>
			<p style={{letterSpacing: '0.2em'}}>404</p>
			<h1>{t('backHome')}</h1>
			<Link href="/">{t('backHome')}</Link>
		</section>
	);
}
