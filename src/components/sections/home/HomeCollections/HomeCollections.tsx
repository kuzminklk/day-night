import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {getCollections, pick, pickList} from '@/content';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import HomeSectionHead from '../HomeSectionHead/HomeSectionHead';
import styles from './HomeCollections.module.css';

type HomeCollectionsProps = {
	locale: Locale;
};

/**
 * The four collections as numbered editorial cards. Collections without
 * suitable photography (curtain rods) get a typographic card built from their
 * own product list — no invented imagery.
 */
export default async function HomeCollections({locale}: HomeCollectionsProps) {
	const t = await getTranslations({locale, namespace: 'home'});
	const tCommon = await getTranslations({locale, namespace: 'common'});
	const collections = getCollections();

	return (
		<section
			className={`section ${styles.collections}`}
			aria-labelledby="home-collections-title"
		>
			<Reveal className="container">
				<HomeSectionHead
					id="home-collections-title"
					kicker={t('collections.kicker')}
					title={t('collections.title')}
					lead={t('collections.lead')}
					action={
						<Link className="link-underline" href="/collections">
							{tCommon('allCollections')} <span aria-hidden="true">→</span>
						</Link>
					}
				/>

				<ul className={styles.grid}>
					{collections.map((collection, index) => (
						<li
							key={collection.slug}
							className={`${styles.item} ${
								index === 1 ? styles.item2 : index === 3 ? styles.item4 : ''
							}`}
						>
							<Link className={styles.card} href={`/collections/${collection.slug}`}>
								{collection.picture ? (
									<div className="image-frame">
										<Image
											src={collection.picture.image.src}
											alt={pick(locale, collection.picture.alt)}
											fill
											sizes="(max-width: 48rem) 100vw, (max-width: 68rem) 45vw, 38vw"
										/>
									</div>
								) : (
									<div className={styles.frameTypographic} aria-hidden="true">
										<div className={styles.frameTop}>
											<span className="section-index">{collection.index}</span>
											<span className="label">{t('collections.indexLabel')}</span>
										</div>
										<ul className={styles.frameProducts}>
											{pickList(locale, collection.products)
												.slice(0, 4)
												.map((product) => (
													<li key={product} className="label">
														{product}
													</li>
												))}
										</ul>
									</div>
								)}

								<div className={styles.meta}>
									<span className={`label ${styles.index}`}>{collection.index}</span>
									<div className={styles.text}>
										<h3 className={styles.title}>{pick(locale, collection.title)}</h3>
										<p className={styles.tagline}>{pick(locale, collection.tagline)}</p>
									</div>
									<span className={styles.arrow} aria-hidden="true">
										→
									</span>
								</div>
							</Link>
						</li>
					))}
				</ul>
			</Reveal>
		</section>
	);
}
