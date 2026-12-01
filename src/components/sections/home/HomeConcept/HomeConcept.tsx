import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {images} from '@/content/images';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import HomeSectionHead from '../HomeSectionHead/HomeSectionHead';
import styles from './HomeConcept.module.css';

type HomeConceptProps = {
	locale: Locale;
};

const PANELS = [
	{key: 'day', image: images.home.conceptDay},
	{key: 'night', image: images.home.conceptNight},
] as const;

/**
 * Full-bleed day/night diptych: the two states of light explained with the
 * salon's own atmosphere photography and oversized type over the image.
 */
export default async function HomeConcept({locale}: HomeConceptProps) {
	const t = await getTranslations({locale, namespace: 'home'});

	return (
		<section className={`section ${styles.concept}`} aria-labelledby="home-concept-title">
			<Reveal className="container">
				<HomeSectionHead
					id="home-concept-title"
					kicker={t('concept.kicker')}
					title={t('concept.title')}
					lead={t('concept.lead')}
				/>
			</Reveal>

			<Reveal className={styles.panels}>
				{PANELS.map(({key, image}) => (
					<article key={key} className={styles.panel}>
						<div className={`${styles.media} photo-scrim`}>
							<Image
								className={`${styles.image} photo-mono`}
								src={image.src}
								alt={t(`concept.${key}.alt`)}
								fill
								sizes="(max-width: 50rem) 100vw, 50vw"
							/>
							<p className={`${styles.label} media-ink`}>{t(`concept.${key}.label`)}</p>
							<h3 className={`${styles.word} media-ink`}>{t(`concept.${key}.title`)}</h3>
						</div>
						<p className={styles.text}>{t(`concept.${key}.text`)}</p>
					</article>
				))}
			</Reveal>

			<div className="container">
				<p className={styles.note}>{t('concept.note')}</p>
			</div>
		</section>
	);
}
