import type {Locale} from '@/i18n/routing';
import {pickList} from '@/content';
import type {Collection} from '@/content';
import {salon} from '@/content/salon';
import styles from './TypographicPanel.module.css';

type TypographicPanelProps = {
	collection: Collection;
	locale: Locale;
	variant?: 'row' | 'hero';
};

/**
 * Typographic stand-in for a collection without suitable photography (curtain
 * rods): a hairline measuring grid, the oversized technical index and the names
 * of the collection's systems set as micro-labels.
 *
 * The panel is purely decorative — the same information is present in the
 * collection heading and product list — so it is hidden from assistive
 * technology instead of repeating the content.
 */
export default function TypographicPanel({
	collection,
	locale,
	variant = 'row',
}: TypographicPanelProps) {
	const products = pickList(locale, collection.products);
	const shown = variant === 'row' ? products.slice(0, 3) : products;

	return (
		<div
			className={`${styles.panel} ${variant === 'hero' ? styles.panelHero : ''}`}
			aria-hidden="true"
		>
			<div className={styles.top}>
				<span className={`section-index ${styles.index}`}>{collection.index}</span>
				<span className={`label ${styles.wordmark}`}>{salon.name}</span>
			</div>
			<ul className={styles.words}>
				{shown.map((product) => (
					<li key={product} className={styles.word}>
						{product}
					</li>
				))}
			</ul>
		</div>
	);
}
