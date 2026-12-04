import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {images} from '@/content/images';
import Logo from '@/components/ui/Logo';
import {salon} from '@/content/salon';
import type {Locale} from '@/i18n/routing';
import styles from './HomeHero.module.css';

type HomeHeroProps = {
	locale: Locale;
};

/**
 * Full-height editorial hero: the illuminated signage lockup — the eye of the
 * salon's real shop sign — as the main brand statement next to the atmosphere
 * photograph. The lockup and the photograph both follow the theme (day photo
 * and day-colour lockup in the light theme, night photo and glowing lockup in
 * the dark one), so the hero itself demonstrates the salon's day/night idea.
 */
export default async function HomeHero({locale}: HomeHeroProps) {
	const t = await getTranslations({locale, namespace: 'home.hero'});
	const tCommon = await getTranslations({locale, namespace: 'common'});
	const tA11y = await getTranslations({locale, namespace: 'a11y'});

	return (
		<section className={styles.hero} aria-labelledby="home-hero-title">
			<div className={styles.content}>
				<p className="kicker">{t('kicker')}</p>

				<h1 className={styles.title} id="home-hero-title" aria-label={tCommon('brand')}>
					<Logo
						className={styles.lockup}
						variant="full"
						brand={tCommon('brand')}
						eyebrow={tCommon('logoEyebrow')}
					/>
				</h1>

				<div className={styles.bottom}>
					<p className={`lead ${styles.lead}`}>{t('lead')}</p>

					<div className={styles.actions}>
						<a
							className="btn btn--primary"
							href={salon.phoneHref}
							aria-label={tCommon('phoneAria')}
						>
							{tCommon('call')}
						</a>
						<Link className="btn btn--ghost" href="/collections">
							{t('collectionsCta')}
							<span aria-hidden="true">→</span>
						</Link>
					</div>

					<ul className={styles.meta}>
						<li className="label">{tCommon('addressShort')}</li>
						<li className="label">{tCommon('freeMeasurement')}</li>
						<li className="label">
							<a href={salon.instagram} target="_blank" rel="noopener noreferrer">
								{salon.instagramHandle}
								<span className="visually-hidden">({tA11y('externalLink')})</span>
							</a>
						</li>
					</ul>
				</div>
			</div>

			<div className={`${styles.media} photo-scrim`}>
				<Image
					className={`${styles.image} ${styles.imageDay} photo-mono`}
					src={images.home.heroDay.src}
					alt={t('imageAlt')}
					fill
					priority
					sizes="(max-width: 60rem) 100vw, 47vw"
				/>
				<Image
					className={`${styles.image} ${styles.imageNight} photo-mono`}
					src={images.home.heroNight.src}
					alt=""
					aria-hidden="true"
					fill
					priority
					sizes="(max-width: 60rem) 100vw, 47vw"
				/>

				<div className={styles.mediaFooter}>
					<p className="label label--wide media-ink">
						<span className={styles.captionDay}>{t('imageDay')}</span>
						<span className={styles.captionNight}>{t('imageNight')}</span>
					</p>
					<a
						className={`${styles.scroll} media-ink`}
						href="#salon"
						aria-label={t('scrollAria')}
					>
						<span aria-hidden="true">{t('scroll')}</span>
						<span className={styles.scrollLine} aria-hidden="true" />
					</a>
				</div>
			</div>
		</section>
	);
}
