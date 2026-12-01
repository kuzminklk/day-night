import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {images} from '@/content/images';
import Reveal from '@/components/ui/Reveal';
import type {Locale} from '@/i18n/routing';
import HomeSectionHead from '../HomeSectionHead/HomeSectionHead';
import styles from './HomeGalleryPreview.module.css';

type HomeGalleryPreviewProps = {
	locale: Locale;
};

const ITEMS = [
	{key: 'living', image: images.gallery.bambooLiving, portrait: false},
	{key: 'skylight', image: images.gallery.plisseSkylight2, portrait: true},
	{key: 'dining', image: images.gallery.bambooDining, portrait: false},
	{key: 'hallway', image: images.gallery.bambooHallway, portrait: true},
	{key: 'detail', image: images.gallery.woodHalfOpen, portrait: false},
] as const;

/**
 * Five real installations in a staggered editorial grid; every card links to
 * the full gallery. Photos are the salon's own work, captioned as what they show.
 */
export default async function HomeGalleryPreview({locale}: HomeGalleryPreviewProps) {
	const t = await getTranslations({locale, namespace: 'home'});
	const tCommon = await getTranslations({locale, namespace: 'common'});

	return (
		<section className={`section ${styles.gallery}`} aria-labelledby="home-gallery-title">
			<Reveal className="container">
				<HomeSectionHead
					id="home-gallery-title"
					kicker={t('gallery.kicker')}
					title={t('gallery.title')}
					lead={t('gallery.lead')}
					action={
						<Link className="link-underline" href="/gallery">
							{tCommon('toGallery')} <span aria-hidden="true">→</span>
						</Link>
					}
				/>

				<ul className={styles.grid}>
					{ITEMS.map(({key, image, portrait}, index) => (
						<li key={key} className={`${styles.item} ${styles[`item${index + 1}`]}`}>
							<Link className={styles.card} href="/gallery">
								<div
									className={`image-frame${portrait ? ' image-frame--portrait' : ''}`}
								>
									<Image
										src={image.src}
										alt={t(`gallery.items.${key}.alt`)}
										fill
										sizes="(max-width: 48rem) 100vw, (max-width: 68rem) 50vw, 34vw"
									/>
								</div>
								<div className={styles.meta}>
									<span className="label">{t(`gallery.items.${key}.title`)}</span>
									<p className={styles.caption}>{t(`gallery.items.${key}.caption`)}</p>
								</div>
							</Link>
						</li>
					))}
				</ul>
			</Reveal>
		</section>
	);
}
