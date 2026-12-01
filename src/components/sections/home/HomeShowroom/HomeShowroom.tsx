import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {images} from '@/content/images';
import {salon} from '@/content/salon';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import styles from './HomeShowroom.module.css';

type HomeShowroomProps = {
	locale: Locale;
};

/**
 * Showroom / contact band: the salon entrance, verified contacts, map link and
 * the visit note. No opening hours — the salon publishes none on the site's
 * verified sources.
 */
export default async function HomeShowroom({locale}: HomeShowroomProps) {
	const t = await getTranslations({locale, namespace: 'home'});
	const tCommon = await getTranslations({locale, namespace: 'common'});
	const tNav = await getTranslations({locale, namespace: 'nav'});

	return (
		<section className={`section ${styles.showroom}`} aria-labelledby="home-showroom-title">
			<Reveal className="container">
				<div className={styles.grid}>
					<div className={styles.content}>
						<p className={`kicker ${styles.kicker}`}>{t('showroom.kicker')}</p>
						<h2 className="section-title" id="home-showroom-title">
							{t('showroom.title')}
						</h2>
						<p className={`lead ${styles.lead}`}>{t('showroom.lead')}</p>

						<dl className={styles.contacts}>
							<div className={styles.contact}>
								<dt className="label">{t('showroom.addressLabel')}</dt>
								<dd className={styles.contactValue}>
									{salon.address[locale]}{' '}
									<a
										className={styles.contactLink}
										href={salon.mapHref}
										target="_blank"
										rel="noopener noreferrer"
									>
										{t('showroom.mapCta')} <span aria-hidden="true">→</span>
									</a>
								</dd>
							</div>
							<div className={styles.contact}>
								<dt className="label">{t('showroom.phoneLabel')}</dt>
								<dd className={styles.contactValue}>
									<a
										className={styles.contactLink}
										href={salon.phoneHref}
										aria-label={tCommon('phoneAria')}
									>
										{salon.phone}
									</a>
								</dd>
							</div>
							<div className={styles.contact}>
								<dt className="label">{t('showroom.instagramLabel')}</dt>
								<dd className={styles.contactValue}>
									<a
										className={styles.contactLink}
										href={salon.instagram}
										target="_blank"
										rel="noopener noreferrer"
									>
										{salon.instagramHandle} <span aria-hidden="true">→</span>
									</a>
								</dd>
							</div>
						</dl>

						<div className={styles.actions}>
							<a className="btn btn--primary" href={salon.phoneHref}>
								{tCommon('call')}
							</a>
							<Link className="btn btn--ghost" href="/contacts">
								{tNav('contacts')} <span aria-hidden="true">→</span>
							</Link>
						</div>

						<p className={styles.note}>{tCommon('visitNote')}</p>
					</div>

					<figure className={styles.figure}>
						<div className="image-frame image-frame--portrait">
							<Image
								src={images.home.showroom.src}
								alt={t('showroom.imageAlt')}
								fill
								sizes="(max-width: 60rem) 100vw, 44vw"
							/>
						</div>
					</figure>
				</div>
			</Reveal>
		</section>
	);
}
