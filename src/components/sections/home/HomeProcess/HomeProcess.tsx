import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {images} from '@/content/images';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import HomeSectionHead from '../HomeSectionHead/HomeSectionHead';
import styles from './HomeProcess.module.css';

type HomeProcessProps = {
	locale: Locale;
};

const STEPS = ['measure', 'choose', 'produce', 'install'] as const;

/** Four numbered steps from free measurement to installation. */
export default async function HomeProcess({locale}: HomeProcessProps) {
	const t = await getTranslations({locale, namespace: 'home'});

	return (
		<section className={`section ${styles.process}`} aria-labelledby="home-process-title">
			<Reveal className="container">
				<HomeSectionHead
					id="home-process-title"
					kicker={t('process.kicker')}
					title={t('process.title')}
					lead={t('process.lead')}
				/>

				<div className={styles.body}>
					<figure className={styles.figure}>
						<div className="image-frame">
							<Image
								src={images.home.processDetail.src}
								alt={t('process.imageAlt')}
								fill
								sizes="(max-width: 60rem) 100vw, 44vw"
							/>
						</div>
					</figure>

					<ol className={styles.steps}>
						{STEPS.map((key, index) => (
							<li key={key} className={styles.step}>
								<span className={styles.stepIndex} aria-hidden="true">
									{String(index + 1).padStart(2, '0')}
								</span>
								<div className={styles.stepBody}>
									<h3 className={styles.stepTitle}>{t(`process.steps.${key}.title`)}</h3>
									<p className={styles.stepText}>{t(`process.steps.${key}.text`)}</p>
								</div>
							</li>
						))}
					</ol>
				</div>

				<p className={styles.note}>{t('process.note')}</p>
			</Reveal>
		</section>
	);
}
