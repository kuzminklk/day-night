import Reveal from '@/components/ui/Reveal';
import styles from './AboutHero.module.css';

type AboutHeroProps = {
	kicker: string;
	title: string;
	lead: string;
	metaCity: string;
	metaAddress: string;
};

/** Editorial opener: oversized statement, city and address as technical micro-labels. */
export default function AboutHero({kicker, title, lead, metaCity, metaAddress}: AboutHeroProps) {
	return (
		<section className={`section ${styles.hero}`}>
			<div className="container">
				<Reveal className={styles.top} delay={0}>
					<p className="kicker">{kicker}</p>
					<p className={styles.meta}>
						<span className="label">{metaCity}</span>
						<span className={styles.metaRule} aria-hidden="true" />
						<span className="label">{metaAddress}</span>
					</p>
				</Reveal>
				<Reveal delay={60}>
					<h1 className={styles.title}>{title}</h1>
				</Reveal>
				<hr className={`hairline ${styles.rule}`} />
				<Reveal delay={120}>
					<p className="lead">{lead}</p>
				</Reveal>
			</div>
		</section>
	);
}
