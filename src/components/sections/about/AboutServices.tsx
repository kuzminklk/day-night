import Reveal from '@/components/ui/Reveal';
import styles from './AboutServices.module.css';

type AboutServiceItem = {
	title: string;
	text: string;
};

type AboutServicesProps = {
	kicker: string;
	title: string;
	items: AboutServiceItem[];
};

/** "What we do": numbered service list beside a sticky section heading. */
export default function AboutServices({kicker, title, items}: AboutServicesProps) {
	return (
		<section className={`section ${styles.services}`}>
			<div className="container">
				<div className={styles.layout}>
					<Reveal as="header" className={styles.aside} delay={0}>
						<p className="kicker">{kicker}</p>
						<h2 className={styles.title}>{title}</h2>
					</Reveal>
					<Reveal delay={80}>
						<ol className={styles.list}>
							{items.map((item, index) => (
								<li key={item.title} className={styles.item}>
									<span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
									<div className={styles.itemBody}>
										<h3 className={styles.itemTitle}>{item.title}</h3>
										<p className={styles.itemText}>{item.text}</p>
									</div>
								</li>
							))}
						</ol>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
