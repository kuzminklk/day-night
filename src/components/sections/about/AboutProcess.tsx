import styles from './AboutProcess.module.css';

type AboutProcessStep = {
	title: string;
	text: string;
};

type AboutProcessProps = {
	kicker: string;
	title: string;
	steps: AboutProcessStep[];
};

/** "How we work": four numbered steps under a hairline. */
export default function AboutProcess({kicker, title, steps}: AboutProcessProps) {
	return (
		<section className={`section ${styles.process}`}>
			<div className="container">
				<header className={styles.header}>
					<p className="kicker">{kicker}</p>
					<h2 className={styles.title}>{title}</h2>
				</header>
				<ol className={styles.steps}>
					{steps.map((step, index) => (
						<li key={step.title} className={styles.step}>
							<span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
							<h3 className={styles.stepTitle}>{step.title}</h3>
							<p className={styles.stepText}>{step.text}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
