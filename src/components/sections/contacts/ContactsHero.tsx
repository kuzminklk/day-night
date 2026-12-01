import Reveal from '@/components/ui/Reveal';
import styles from './ContactsHero.module.css';

type ContactsHeroProps = {
	kicker: string;
	title: string;
	lead: string;
};

/** Editorial opener for the contacts page. */
export default function ContactsHero({kicker, title, lead}: ContactsHeroProps) {
	return (
		<section className={`section ${styles.hero}`}>
			<div className="container">
				<Reveal delay={0}>
					<p className={`kicker ${styles.kicker}`}>{kicker}</p>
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
