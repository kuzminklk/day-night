import {salon} from '@/content/salon';
import Reveal from '@/components/ui/Reveal';
import styles from './CollectionCta.module.css';

type CollectionCtaProps = {
	kicker: string;
	title: string;
	text: string;
	callLabel: string;
	measurementLabel: string;
	phoneAria: string;
};

/** Conversion band closing every collection page: call + free measurement. */
export default function CollectionCta({
	kicker,
	title,
	text,
	callLabel,
	measurementLabel,
	phoneAria,
}: CollectionCtaProps) {
	return (
		<section className={`section ${styles.section}`}>
			<Reveal className="container">
				<div className={styles.grid}>
					<div className={styles.copy}>
						<p className="kicker">{kicker}</p>
						<h2 className={styles.title}>{title}</h2>
						<p className={styles.text}>{text}</p>
					</div>
					<div className={styles.actions}>
						<a className="btn btn--primary" href={salon.phoneHref} aria-label={phoneAria}>
							<span>{callLabel}</span>
							<span className={styles.phone}>{salon.phone}</span>
						</a>
						<p className={`label ${styles.note}`}>{measurementLabel}</p>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
