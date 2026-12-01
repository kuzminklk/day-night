import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {getCollections} from '@/content';
import Reveal from '@/components/ui/Reveal';
import CollectionRow from './CollectionRow';
import styles from './CollectionsIndex.module.css';

type CollectionsIndexProps = {
	locale: Locale;
};

/** The editorial catalogue index: page hero, four collection rows, extras. */
export default async function CollectionsIndex({locale}: CollectionsIndexProps) {
	const t = await getTranslations({locale, namespace: 'collections'});
	const tCommon = await getTranslations({locale, namespace: 'common'});
	const collections = getCollections();
	const moreItems = t.raw('more.items') as string[];
	const first = collections[0];
	const last = collections[collections.length - 1];
	const range = first && last ? `${first.index} — ${last.index}` : null;

	return (
		<>
			<section className={styles.hero}>
				<Reveal className="container">
					<div className={styles.heroMeta}>
						<p className="kicker">{t('hero.kicker')}</p>
						{range ? <span className="label">{range}</span> : null}
					</div>
					<h1 className={styles.heroTitle}>{t('hero.title')}</h1>
					<p className={`lead ${styles.heroLead}`}>{t('hero.lead')}</p>
				</Reveal>
			</section>

			<section className={styles.catalogue}>
				<div className="container">
					{collections.map((collection, position) => (
						<CollectionRow
							key={collection.slug}
							collection={collection}
							locale={locale}
							label={t('collectionLabel', {index: collection.index})}
							readMore={tCommon('readMore')}
							reversed={position % 2 === 1}
						/>
					))}
				</div>
			</section>

			<section className={`section ${styles.more}`}>
				<div className="container">
					<Reveal className={styles.moreHead}>
						<div>
							<p className="kicker">{t('more.kicker')}</p>
							<h2 className={`section-title ${styles.moreTitle}`}>{t('more.title')}</h2>
						</div>
						<p className={`lead ${styles.moreLead}`}>{t('more.lead')}</p>
					</Reveal>
					<Reveal as="ul" className={styles.moreList} delay={80}>
						{moreItems.map((item, position) => (
							<li key={item} className={styles.moreItem}>
								<span className={`label ${styles.moreIndex}`}>
									{String(position + 1).padStart(2, '0')}
								</span>
								<span className={styles.moreName}>{item}</span>
							</li>
						))}
					</Reveal>
				</div>
			</section>
		</>
	);
}
