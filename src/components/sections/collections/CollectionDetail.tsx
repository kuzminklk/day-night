import type {Locale} from '@/i18n/routing';
import {pick, pickList} from '@/content';
import type {Collection} from '@/content';
import Reveal from '@/components/ui/Reveal';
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
						<Reveal className={styles.description}>{pick(locale, collection.description)}</Reveal>
						<Reveal className={styles.products} delay={80}>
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
						</Reveal>
					</div>
				</div>
			</section>

			<section className={`section ${styles.features}`}>
				<div className="container">
					<Reveal className={styles.sectionHead}>
						<h2 className="section-title">{featuresTitle}</h2>
					</Reveal>
					<ol className={styles.featuresGrid}>
						{collection.features.map((feature, position) => (
							<Reveal
								as="li"
								key={pick(locale, feature.title)}
								className={styles.feature}
								delay={position * 80}
							>
								<span className={`label ${styles.featureIndex}`}>
									{String(position + 1).padStart(2, '0')}
								</span>
								<h3 className={styles.featureTitle}>{pick(locale, feature.title)}</h3>
								<p className={styles.featureText}>{pick(locale, feature.text)}</p>
							</Reveal>
						))}
					</ol>
				</div>
			</section>

			<section className={`section section--tight ${styles.facts}`}>
				<div className="container">
					<Reveal className={styles.sectionHead}>
						<h2 className="section-title">{factsTitle}</h2>
					</Reveal>
					<dl className={styles.factsList}>
						{collection.facts.map((fact, position) => (
							<Reveal
								as="div"
								key={pick(locale, fact.label)}
								className={styles.fact}
								delay={position * 80}
							>
								<dt className="label">{pick(locale, fact.label)}</dt>
								<dd className={styles.factValue}>{pick(locale, fact.value)}</dd>
							</Reveal>
						))}
					</dl>
				</div>
			</section>
		</>
	);
}
