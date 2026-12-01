import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import styles from './HomeMarquee.module.css';

type HomeMarqueeProps = {
	locale: Locale;
};

/**
 * CSS-only ribbon of product words between the hero and the manifesto.
 * The list is rendered twice for a seamless loop; the duplicate is hidden from
 * assistive technology. Animation is disabled under reduced motion.
 */
export default async function HomeMarquee({locale}: HomeMarqueeProps) {
	const t = await getTranslations({locale, namespace: 'home'});
	const words = t.raw('marquee') as string[];

	return (
		<div className={styles.marquee} role="region" aria-label={t('marqueeAria')}>
			<div className={styles.track}>
				{(['primary', 'duplicate'] as const).map((copy) => (
					<ul
						key={copy}
						className={`${styles.list} ${copy === 'duplicate' ? styles.duplicate : ''}`}
						aria-hidden={copy === 'duplicate' ? true : undefined}
					>
						{words.map((word) => (
							<li key={`${copy}-${word}`} className={styles.item}>
								{word}
							</li>
						))}
					</ul>
				))}
			</div>
		</div>
	);
}
