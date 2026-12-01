import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pick} from '@/content';
import type {GalleryItem} from '@/content';
import Reveal from '@/components/ui/Reveal';
import styles from './RelatedWorks.module.css';

type RelatedWorksProps = {
	items: GalleryItem[];
	locale: Locale;
	title: string;
	galleryLabel: string;
};

/**
 * Photo strip of real installations for the collection. Rendered only when the
 * gallery has works in the matching category, so a young gallery never shows an
 * empty band.
 */
export default function RelatedWorks({items, locale, title, galleryLabel}: RelatedWorksProps) {
	if (items.length === 0) return null;

	const shown = items.slice(0, 3);

	return (
		<section className={`section section--tight ${styles.section}`}>
			<div className="container">
				<Reveal className={styles.head}>
					<h2 className="section-title">{title}</h2>
					<Link className={styles.link} href="/gallery">
						<span className={`link-underline ${styles.linkLabel}`}>{galleryLabel}</span>
					</Link>
				</Reveal>
				<ul className={styles.grid}>
					{shown.map((item, position) => (
						<Reveal as="li" key={item.id} className={styles.item} delay={position * 80}>
							<div className="image-frame image-frame--portrait">
								<Image
									src={item.picture.image.src}
									alt={pick(locale, item.picture.alt)}
									fill
									sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 92vw"
								/>
							</div>
							<span className={`label ${styles.caption}`}>{pick(locale, item.title)}</span>
						</Reveal>
					))}
				</ul>
			</div>
		</section>
	);
}
