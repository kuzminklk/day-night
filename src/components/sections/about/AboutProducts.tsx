import Reveal from '@/components/ui/Reveal';
import styles from './AboutProducts.module.css';

type AboutProductItem = {
	title: string;
	text: string;
};

type AboutProductsProps = {
	kicker: string;
	title: string;
	items: AboutProductItem[];
};

/** "Product world": the salon's range as a hairline card grid. */
export default function AboutProducts({kicker, title, items}: AboutProductsProps) {
	return (
		<section className={`section ${styles.products}`}>
			<div className="container">
				<Reveal as="header" className={styles.header} delay={0}>
					<p className="kicker">{kicker}</p>
					<h2 className={styles.title}>{title}</h2>
				</Reveal>
				<Reveal as="ul" className={styles.grid} delay={80}>
					{items.map((item, index) => (
						<li key={item.title} className={styles.card}>
							<span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
							<h3 className={styles.cardTitle}>{item.title}</h3>
							<p className={styles.cardText}>{item.text}</p>
						</li>
					))}
				</Reveal>
			</div>
		</section>
	);
}
