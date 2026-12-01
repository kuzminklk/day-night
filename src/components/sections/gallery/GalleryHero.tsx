import Reveal from '@/components/ui/Reveal';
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
				<Reveal className={styles.top} delay={0}>
					<p className="kicker">{kicker}</p>
					<span className={`label ${styles.count}`}>{count}</span>
				</Reveal>
				<Reveal delay={60}>
					<h1 className={styles.title}>{title}</h1>
				</Reveal>
				<hr className={`hairline ${styles.rule}`} />
				<Reveal className={styles.foot} delay={120}>
					<p className="lead">{lead}</p>
					<p className={styles.note}>{sourceNote}</p>
				</Reveal>
			</div>
		</section>
	);
}
