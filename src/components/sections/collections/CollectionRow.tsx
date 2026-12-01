import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pick} from '@/content';
import type {Collection} from '@/content';
import Reveal from '@/components/ui/Reveal';
import TypographicPanel from './TypographicPanel';
import styles from './CollectionRow.module.css';

type CollectionRowProps = {
	collection: Collection;
	locale: Locale;
	label: string;
	readMore: string;
	reversed?: boolean;
};

/** One collection as a large alternating editorial row of the catalogue. */
export default function CollectionRow({
	collection,
	locale,
	label,
	readMore,
	reversed = false,
}: CollectionRowProps) {
	const {picture} = collection;

	return (
		<article className={`${styles.row} ${reversed ? styles.reversed : ''}`}>
			<Reveal className={styles.visual}>
				{picture ? (
					<div className="image-frame">
						<Image
							src={picture.image.src}
							alt={pick(locale, picture.alt)}
							fill
							sizes="(min-width: 64rem) 52vw, 92vw"
						/>
					</div>
				) : (
					<TypographicPanel collection={collection} locale={locale} />
				)}
			</Reveal>
			<Reveal className={styles.body} delay={80}>
				<p className="label">{label}</p>
				<h2 className={styles.title}>{pick(locale, collection.title)}</h2>
				<p className={styles.tagline}>{pick(locale, collection.tagline)}</p>
				<p className={styles.description}>{pick(locale, collection.description)}</p>
				<Link className={styles.link} href={`/collections/${collection.slug}`}>
					<span className={`link-underline ${styles.linkLabel}`}>{readMore}</span>
					<span className={styles.arrow} aria-hidden="true">
						→
					</span>
				</Link>
			</Reveal>
		</article>
	);
}
