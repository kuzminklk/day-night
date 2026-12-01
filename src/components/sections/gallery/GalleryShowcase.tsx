'use client';

import Image from 'next/image';
import {useCallback, useMemo, useState} from 'react';
import type {GalleryCategory} from '@/content/types';
import GalleryLightbox from './GalleryLightbox';
import {
	fillTemplate,
	type GalleryCard,
	type GalleryCardLabels,
	type GalleryFilterLabels,
	type GalleryLightboxLabels,
} from './types';
import styles from './GalleryShowcase.module.css';

const CATEGORY_ORDER: GalleryCategory[] = [
	'bamboo-wood',
	'roller-blinds',
	'plisse-skylight',
	'details',
];

/** Column spans of the editorial grid pattern, repeated every six cards. */
const SPANS = [7, 5, 5, 7, 8, 4];

/** A `sizes` hint that follows the variant column span. */
function sizesFor(index: number): string {
	const span = SPANS[index % SPANS.length];
	return `(max-width: 40rem) 92vw, (max-width: 64rem) 46vw, ${Math.round((span / 12) * 100)}vw`;
}

type GalleryShowcaseProps = {
	items: GalleryCard[];
	filters: GalleryFilterLabels & {sectionTitle: string};
	card: GalleryCardLabels;
	lightbox: GalleryLightboxLabels;
};

/**
 * Filterable photo grid. The chips filter the list in place (no URL change);
 * opening a card mounts the lightbox over the grid. Everything below the fold
 * stays server-rendered — this is the only interactive part of the page.
 */
export default function GalleryShowcase({
	items,
	filters,
	card,
	lightbox,
}: GalleryShowcaseProps) {
	const [active, setActive] = useState<'all' | GalleryCategory>('all');
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const visible = useMemo(
		() => (active === 'all' ? items : items.filter((item) => item.category === active)),
		[active, items],
	);

	const categories = useMemo(
		() => CATEGORY_ORDER.filter((category) => items.some((item) => item.category === category)),
		[items],
	);

	const chips: Array<{key: 'all' | GalleryCategory; label: string}> = [
		{key: 'all', label: filters.all},
		...categories.map((category) => ({key: category, label: filters.categories[category]})),
	];

	const handleFilter = (next: 'all' | GalleryCategory) => {
		setOpenIndex(null);
		setActive(next);
	};

	const handleClose = useCallback(() => setOpenIndex(null), []);

	return (
		<section className={`section section--flush-top ${styles.showcase}`}>
			<div className="container">
				<h2 className="visually-hidden">{filters.sectionTitle}</h2>

				<div className={styles.toolbar}>
					<span className={`label ${styles.legend}`}>{filters.legend}</span>
					<div className={styles.chips} role="group" aria-label={filters.ariaLabel}>
						{chips.map((chip) => (
							<button
								key={chip.key}
								type="button"
								className={styles.chip}
								aria-pressed={active === chip.key}
								onClick={() => handleFilter(chip.key)}
							>
								{chip.label}
							</button>
						))}
					</div>
					<p className={`label ${styles.result}`} aria-live="polite">
						{fillTemplate(filters.result, {shown: visible.length, total: items.length})}
					</p>
				</div>

				<ul className={styles.grid}>
					{visible.map((item, index) => (
						<li key={item.id} className={styles.cell} data-variant={index % SPANS.length}>
							<figure className={styles.figure}>
								<button
									type="button"
									className={styles.trigger}
									aria-haspopup="dialog"
									aria-label={fillTemplate(card.open, {title: item.title})}
									onClick={() => setOpenIndex(index)}
								>
									<span className={`image-frame ${styles.frame}`}>
										<Image
											src={item.src}
											width={item.width}
											height={item.height}
											alt={item.alt}
											sizes={sizesFor(index)}
											loading={index < 2 ? 'eager' : 'lazy'}
										/>
									</span>
								</button>
								<figcaption className={styles.caption}>
									<span className={styles.metaRow}>
										<span className="label">{item.categoryLabel}</span>
										<span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
									</span>
									<span className={styles.cardTitle}>{item.title}</span>
									<span className={styles.cardText}>{item.caption}</span>
								</figcaption>
							</figure>
						</li>
					))}
				</ul>
			</div>

			{openIndex !== null ? (
				<GalleryLightbox
					items={visible}
					index={openIndex}
					onClose={handleClose}
					onNavigate={setOpenIndex}
					labels={lightbox}
				/>
			) : null}
		</section>
	);
}
