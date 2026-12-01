import type {Locale} from '@/i18n/routing';
import {pick, pickList} from '@/content';
import type {Collection} from '@/content';
import styles from './CollectionDetail.module.css';

type CollectionDetailProps = {
	collection: Collection;
	locale: Locale;
	productsTitle: string;
	featuresTitle: string;
	factsTitle: string;
};

/**
 * Everything below the hero: the collection description beside its product
 * list, the four headline features in a two-column editorial grid and the
 * practical facts as a hairline table.
 */
export default function CollectionDetail({
	collection,
	locale,
	productsTitle,
	featuresTitle,
	factsTitle,
}: CollectionDetailProps) {
	const products = pickList(locale, collection.products);

	return (
		<>
			<section className={`section section--tight ${styles.overview}`}>
				<div className="container">
					<div className={styles.overviewGrid}>
						<p className={styles.description}>{pick(locale, collection.description)}</p>
						<div className={styles.products}>
							<h2 className={`label ${styles.productsTitle}`}>{productsTitle}</h2>
							<ul className={styles.productList}>
								{products.map((product, position) => (
									<li key={product} className={styles.product}>
										<span className={`label ${styles.productIndex}`}>
											{String(position + 1).padStart(2, '0')}
										</span>
										<span>{product}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			<section className={`section ${styles.features}`}>
				<div className="container">
					<div className={styles.sectionHead}>
						<h2 className="section-title">{featuresTitle}</h2>
					</div>
					<ol className={styles.featuresGrid}>
						{collection.features.map((feature, position) => (
							<li key={pick(locale, feature.title)} className={styles.feature}>
								<span className={`label ${styles.featureIndex}`}>
									{String(position + 1).padStart(2, '0')}
								</span>
								<h3 className={styles.featureTitle}>{pick(locale, feature.title)}</h3>
								<p className={styles.featureText}>{pick(locale, feature.text)}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className={`section section--tight ${styles.facts}`}>
				<div className="container">
					<div className={styles.sectionHead}>
						<h2 className="section-title">{factsTitle}</h2>
					</div>
					<dl className={styles.factsList}>
						{collection.facts.map((fact) => (
							<div key={pick(locale, fact.label)} className={styles.fact}>
								<dt className="label">{pick(locale, fact.label)}</dt>
								<dd className={styles.factValue}>{pick(locale, fact.value)}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>
		</>
	);
}
