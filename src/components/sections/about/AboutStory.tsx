import Image from 'next/image';
import styles from './AboutStory.module.css';

type AboutStoryPhoto = {
	src: string;
	width: number;
	height: number;
	alt: string;
};

type AboutStoryProps = {
	kicker: string;
	title: string;
	body: string;
	body2: string;
	photoCaption: string;
	photo?: AboutStoryPhoto;
};

/** "Who we are": running text paired with a real installation photograph. */
export default function AboutStory({
	kicker,
	title,
	body,
	body2,
	photoCaption,
	photo,
}: AboutStoryProps) {
	return (
		<section className={`section ${styles.story}`}>
			<div className="container">
				<div className={styles.layout}>
					<div className={styles.text}>
						<p className="kicker">{kicker}</p>
						<h2 className={styles.title}>{title}</h2>
						<p className={styles.body}>{body}</p>
						<p className={styles.body}>{body2}</p>
					</div>
					{photo ? (
						<figure className={styles.media}>
							<div className={`image-frame ${styles.frame}`}>
								<Image
									src={photo.src}
									width={photo.width}
									height={photo.height}
									alt={photo.alt}
									sizes="(max-width: 40rem) 92vw, (max-width: 64rem) 46vw, 40vw"
									loading="lazy"
								/>
							</div>
							<figcaption className={`label ${styles.caption}`}>{photoCaption}</figcaption>
						</figure>
					) : null}
				</div>
			</div>
		</section>
	);
}
