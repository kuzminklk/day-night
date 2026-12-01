import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {salon} from '@/content/salon';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import HomeSectionHead from '../HomeSectionHead/HomeSectionHead';
import styles from './HomeManifesto.module.css';

type HomeManifestoProps = {
	locale: Locale;
};

const PRINCIPLES = ['measure', 'size', 'install'] as const;

/**
 * About teaser: the page's single two-tone statement about light, the salon in
 * one sentence and the three verified promises — free measurement, custom size,
 * installation.
 */
export default async function HomeManifesto({locale}: HomeManifestoProps) {
	const t = await getTranslations({locale, namespace: 'home'});

	return (
		<section
			className={`section ${styles.manifesto}`}
			id="salon"
			aria-labelledby="home-manifesto-title"
		>
			<Reveal className="container">
				<HomeSectionHead
					id="home-manifesto-title"
					kicker={t('manifesto.kicker')}
					title={t('manifesto.title')}
					titleItalic={t('manifesto.titleItalic')}
					variant="statement"
				/>

				<div className={styles.body}>
					<p className={`lead ${styles.lead}`}>{t('manifesto.lead')}</p>

					<div className={styles.text}>
						<p>{t('manifesto.text')}</p>
						<div className={styles.footer}>
							<Link className="link-underline" href="/about">
								{t('manifesto.link')} <span aria-hidden="true">→</span>
							</Link>
							<span className={`label ${styles.address}`}>{salon.address[locale]}</span>
						</div>
					</div>
				</div>

				<dl className={styles.principles}>
					{PRINCIPLES.map((key) => (
						<div key={key} className={styles.principle}>
							<dt className={`label ${styles.principleLabel}`}>
								{t(`manifesto.principles.${key}.label`)}
							</dt>
							<dd className={styles.principleValue}>
								{t(`manifesto.principles.${key}.value`)}
							</dd>
						</div>
					))}
				</dl>
			</Reveal>
		</section>
	);
}
