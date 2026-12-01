import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {getInstagramPosts} from '@/content';
import {salon} from '@/content/salon';
import {formatDate} from '@/lib/format';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import HomeSectionHead from '../HomeSectionHead/HomeSectionHead';
import styles from './HomeInstagram.module.css';

type HomeInstagramProps = {
	locale: Locale;
};

/**
 * Six curated real posts from the salon's Instagram. Every card is an external
 * link opening in a new tab; the publication date is formatted per locale.
 */
export default async function HomeInstagram({locale}: HomeInstagramProps) {
	const t = await getTranslations({locale, namespace: 'home'});
	const posts = getInstagramPosts();

	return (
		<section className={`section ${styles.instagram}`} aria-labelledby="home-instagram-title">
			<Reveal className="container">
				<HomeSectionHead
					id="home-instagram-title"
					kicker={t('instagram.kicker')}
					title={t('instagram.title')}
					lead={t('instagram.lead')}
					action={
						<a
							className="link-underline"
							href={salon.instagram}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={t('instagram.handleAria')}
						>
							{salon.instagramHandle} <span aria-hidden="true">→</span>
						</a>
					}
				/>

				<ul className={styles.grid}>
					{posts.map((post) => (
						<li key={post.code}>
							<a
								className={styles.post}
								href={post.url}
								target="_blank"
								rel="noopener noreferrer"
							>
								<div className="image-frame">
									<Image
										src={post.image.src}
										alt={post.caption[locale]}
										fill
										sizes="(max-width: 36rem) 100vw, (max-width: 63rem) 50vw, 31vw"
									/>
								</div>
								<p className={styles.caption}>{post.caption[locale]}</p>
								<div className={styles.meta}>
									<time className="label" dateTime={post.date}>
										{formatDate(locale, post.date)}
									</time>
									<span className={styles.arrow} aria-hidden="true">
										→
									</span>
								</div>
							</a>
						</li>
					))}
				</ul>
			</Reveal>
		</section>
	);
}
