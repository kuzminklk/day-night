import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pick} from '@/content';
import type {Collection} from '@/content';
import Reveal from '@/components/ui/Reveal';
import styles from './NextCollection.module.css';

type NextCollectionProps = {
	collection: Collection;
	locale: Locale;
	label: string;
};

/** Editorial link to the next collection, closing the page before the CTA. */
export default function NextCollection({collection, locale, label}: NextCollectionProps) {
	return (
		<Reveal className={`container ${styles.wrap}`}>
			<span className={`label ${styles.label}`}>{label}</span>
			<Link className={styles.link} href={`/collections/${collection.slug}`}>
				<span className={`label ${styles.index}`} aria-hidden="true">
					{collection.index}
				</span>
				<span className={styles.title}>{pick(locale, collection.title)}</span>
				<span className={styles.arrow} aria-hidden="true">
					→
				</span>
			</Link>
		</Reveal>
	);
}
