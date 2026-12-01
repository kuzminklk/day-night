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
				<p className={`kicker ${styles.kicker}`}>{kicker}</p>
				<h1 className={styles.title}>{title}</h1>
				<hr className={`hairline ${styles.rule}`} />
				<p className="lead">{lead}</p>
			</div>
		</section>
	);
}
