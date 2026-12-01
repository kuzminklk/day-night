import Reveal from '@/components/ui/Reveal';
import {salon} from '@/content/salon';
import styles from './ContactsVisit.module.css';

type ContactsVisitProps = {
	kicker: string;
	title: string;
	text: string;
	callLabel: string;
};

/** "How to find us": directions from the verified address plus the primary call action. */
export default function ContactsVisit({kicker, title, text, callLabel}: ContactsVisitProps) {
	return (
		<section className={`section section--tight ${styles.visit}`}>
			<div className="container">
				<Reveal className={styles.band} delay={0}>
					<div className={styles.content}>
						<p className="kicker">{kicker}</p>
						<h2 className={styles.title}>{title}</h2>
						<p className={styles.text}>{text}</p>
					</div>
					<div className={styles.actions}>
						<a className="btn btn--primary" href={salon.phoneHref}>
							{callLabel}
							<span className={styles.phone}>{salon.phone}</span>
						</a>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
