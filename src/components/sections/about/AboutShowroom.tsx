import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import {Link} from '@/i18n/navigation';
import {salon} from '@/content/salon';
import styles from './AboutShowroom.module.css';

type AboutShowroomProps = {
	kicker: string;
	title: string;
	text: string;
	photo: {src: string; width: number; height: number; alt: string};
	photoCaption: string;
	callLabel: string;
	contactsLabel: string;
};

/** Showroom block with the verified address and the two conversion actions. */
export default function AboutShowroom({
	kicker,
	title,
	text,
	photo,
	photoCaption,
	callLabel,
	contactsLabel,
}: AboutShowroomProps) {
	return (
		<section className={`section section--tight ${styles.showroom}`}>
			<div className="container">
				<div className={styles.band}>
					<Reveal as="figure" className={styles.media} delay={0}>
						<div className={`image-frame image-frame--portrait ${styles.frame}`}>
							<Image
								src={photo.src}
								width={photo.width}
								height={photo.height}
								alt={photo.alt}
								sizes="(max-width: 40rem) 92vw, (max-width: 64rem) 46vw, 36vw"
								loading="lazy"
							/>
						</div>
						<figcaption className={`label ${styles.caption}`}>{photoCaption}</figcaption>
					</Reveal>
					<Reveal className={styles.content} delay={100}>
						<p className="kicker">{kicker}</p>
						<h2 className={styles.title}>{title}</h2>
						<p className={styles.text}>{text}</p>
						<div className={styles.actions}>
							<a className="btn btn--primary" href={salon.phoneHref}>
								{callLabel}
								<span className={styles.phone}>{salon.phone}</span>
							</a>
							<Link className="btn" href="/contacts">
								{contactsLabel}
							</Link>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
