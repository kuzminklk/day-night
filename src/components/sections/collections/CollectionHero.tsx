import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pick} from '@/content';
import type {Collection} from '@/content';
import Reveal from '@/components/ui/Reveal';
import TypographicPanel from './TypographicPanel';
import styles from './CollectionHero.module.css';

type CollectionHeroProps = {
	collection: Collection;
	locale: Locale;
	label: string;
	backLabel: string;
};

/**
 * Detail-page hero: the oversized display title, the collection tagline and a
 * tall photo. Collections without photography swap the photo for the
 * typographic panel, so no image is ever faked.
 */
export default function CollectionHero({
	collection,
	locale,
	label,
	backLabel,
}: CollectionHeroProps) {
	const {picture} = collection;

	return (
		<section className={styles.hero}>
			<div className="container">
				<Reveal className={styles.meta}>
					<Link className={styles.back} href="/collections">
						<span aria-hidden="true">←</span>
						<span className={`link-underline ${styles.backLabel}`}>{backLabel}</span>
					</Link>
					<span className="label">{label}</span>
				</Reveal>
				<Reveal className={styles.titleBlock} delay={80}>
					<h1 className={styles.title}>{pick(locale, collection.title)}</h1>
				</Reveal>
				<Reveal className={styles.grid} delay={160}>
					<p className={styles.tagline}>{pick(locale, collection.tagline)}</p>
					<div className={styles.visual}>
						{picture ? (
							<div className="image-frame">
								<Image
									src={picture.image.src}
									alt={pick(locale, picture.alt)}
									fill
									sizes="(min-width: 64rem) 54vw, 92vw"
									preload
								/>
							</div>
						) : (
							<TypographicPanel collection={collection} locale={locale} variant="hero" />
						)}
					</div>
				</Reveal>
			</div>
		</section>
	);
}
