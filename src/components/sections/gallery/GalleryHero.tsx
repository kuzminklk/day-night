import styles from './GalleryHero.module.css';

type GalleryHeroProps = {
	kicker: string;
	title: string;
	lead: string;
	count: string;
	sourceNote: string;
};

/** Editorial page opener for the gallery: tiny label row, oversized display title. */
export default function GalleryHero({kicker, title, lead, count, sourceNote}: GalleryHeroProps) {
	return (
		<section className={`section ${styles.hero}`}>
			<div className="container">
				<div className={styles.top}>
					<p className="kicker">{kicker}</p>
					<span className={`label ${styles.count}`}>{count}</span>
				</div>
				<h1 className={styles.title}>{title}</h1>
				<hr className={`hairline ${styles.rule}`} />
				<div className={styles.foot}>
					<p className="lead">{lead}</p>
					<p className={styles.note}>{sourceNote}</p>
				</div>
			</div>
		</section>
	);
}
