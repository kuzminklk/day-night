import type {ReactNode} from 'react';
import styles from './HomeSectionHead.module.css';

type HomeSectionHeadProps = {
	/** Tiny numbered section label, e.g. "02 — Каталог". */
	kicker: string;
	title: string;
	/** Optional italic continuation rendered on its own line (used once per page). */
	titleItalic?: string;
	lead?: string;
	/** Optional action (a link) aligned to the kicker row. */
	action?: ReactNode;
	/** Set on the heading so the section can point `aria-labelledby` at it. */
	id?: string;
	/** "statement" is the larger, two-tone section statement variant. */
	variant?: 'title' | 'statement';
};

/**
 * Shared editorial header for the home page sections: hairline rule, tiny
 * numbered kicker, display title and an optional side note. The manifesto uses
 * the "statement" variant — the one two-tone heading allowed per page.
 */
export default function HomeSectionHead({
	kicker,
	title,
	titleItalic,
	lead,
	action,
	id,
	variant = 'title',
}: HomeSectionHeadProps) {
	const titleClass = variant === 'statement' ? 'statement' : 'section-title';

	return (
		<header className={styles.head}>
			<p className={`kicker ${styles.kicker}`}>{kicker}</p>
			{action ? <div className={styles.action}>{action}</div> : null}
			<h2 className={`${titleClass} ${styles.title}`} id={id}>
				{title}
				{titleItalic ? (
					<>
						{' '}
						<em className={styles.titleItalic}>{titleItalic}</em>
					</>
				) : null}
			</h2>
			{lead ? <p className={`lead ${styles.lead}`}>{lead}</p> : null}
		</header>
	);
}
