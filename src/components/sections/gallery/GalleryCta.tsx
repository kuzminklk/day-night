import Reveal from '@/components/ui/Reveal';
import {Link} from '@/i18n/navigation';
import {salon} from '@/content/salon';
import styles from './GalleryCta.module.css';

type GalleryCtaProps = {
	kicker: string;
	title: string;
	text: string;
	callLabel: string;
	collectionsLabel: string;
};

/** Closing call to action after the portfolio: call the salon or browse the collections. */
export default function GalleryCta({
	kicker,
	title,
	text,
	callLabel,
	collectionsLabel,
}: GalleryCtaProps) {
	return (
		<section className={`section section--tight ${styles.cta}`}>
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
						<Link className="btn" href="/collections">
							{collectionsLabel}
						</Link>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
