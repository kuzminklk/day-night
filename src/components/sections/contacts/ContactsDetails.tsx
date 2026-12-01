import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import {salon} from '@/content/salon';
import styles from './ContactsDetails.module.css';

type ContactsDetailsProps = {
	kicker: string;
	address: string;
	addressLabel: string;
	phoneLabel: string;
	instagramLabel: string;
	unpLabel: string;
	externalLabel: string;
	photo: {src: string; width: number; height: number; alt: string};
	photoCaption: string;
	mapCta: string;
	instagramCta: string;
	callLabel: string;
	visitNote: string;
};

/** Verified contact details beside the photo of the salon entrance. */
export default function ContactsDetails({
	kicker,
	address,
	addressLabel,
	phoneLabel,
	instagramLabel,
	unpLabel,
	externalLabel,
	photo,
	photoCaption,
	mapCta,
	instagramCta,
	callLabel,
	visitNote,
}: ContactsDetailsProps) {
	return (
		<section className={`section ${styles.details}`}>
			<div className="container">
				<div className={styles.layout}>
					<Reveal as="figure" className={styles.media} delay={0}>
						<div className={`image-frame image-frame--portrait ${styles.frame}`}>
							<Image
								src={photo.src}
								width={photo.width}
								height={photo.height}
								alt={photo.alt}
								sizes="(max-width: 40rem) 92vw, (max-width: 64rem) 46vw, 38vw"
								loading="lazy"
							/>
						</div>
						<figcaption className={`label ${styles.caption}`}>{photoCaption}</figcaption>
					</Reveal>

					<Reveal className={styles.info} delay={100}>
						<p className="kicker">{kicker}</p>
						<dl className={styles.list}>
							<div className={styles.row}>
								<dt className={`label ${styles.term}`}>{addressLabel}</dt>
								<dd className={styles.value}>
									<a
										className={`link-underline ${styles.strong}`}
										href={salon.mapHref}
										target="_blank"
										rel="noopener noreferrer"
									>
										{address}
										<span className="visually-hidden"> ({externalLabel})</span>
									</a>
								</dd>
							</div>
							<div className={styles.row}>
								<dt className={`label ${styles.term}`}>{phoneLabel}</dt>
								<dd className={styles.value}>
									<a className={`link-underline ${styles.strong}`} href={salon.phoneHref}>
										{salon.phone}
									</a>
								</dd>
							</div>
							<div className={styles.row}>
								<dt className={`label ${styles.term}`}>{instagramLabel}</dt>
								<dd className={styles.value}>
									<a
										className={`link-underline ${styles.strong}`}
										href={salon.instagram}
										target="_blank"
										rel="noopener noreferrer"
									>
										{salon.instagramHandle}
										<span className="visually-hidden"> ({externalLabel})</span>
									</a>
								</dd>
							</div>
							<div className={styles.row}>
								<dt className={`label ${styles.term}`}>{unpLabel}</dt>
								<dd className={styles.value}>{salon.unp}</dd>
							</div>
						</dl>

						<div className={styles.actions}>
							<a className="btn btn--primary" href={salon.phoneHref}>
								{callLabel}
								<span className={styles.phone}>{salon.phone}</span>
							</a>
							<a
								className="btn"
								href={salon.mapHref}
								target="_blank"
								rel="noopener noreferrer"
							>
								{mapCta}
							</a>
							<a
								className="btn"
								href={salon.instagram}
								target="_blank"
								rel="noopener noreferrer"
							>
								{instagramCta}
							</a>
						</div>

						<p className={styles.visitNote}>{visitNote}</p>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
