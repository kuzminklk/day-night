import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {type Locale} from '@/i18n/routing';
import {salon} from '@/content/salon';
import {site} from '@/lib/site';
import {Instagram, Phone} from '@/components/ui/Icons';
import styles from './SiteFooter.module.css';

/**
 * Site footer: oversized wordmark, short salon description, call to action,
 * navigation and contact columns, the legal and copyright lines, and the
 * project small print: the «Digital Belarus» project it belongs to, its author
 * and the source code.
 *
 * Server component; every visible string comes from the `footer`, `nav` and
 * `common` message namespaces, and the facts come from src/content/salon.ts.
 */
export default async function SiteFooter() {
	const [tFooter, tNav, tCommon, tA11y, locale] = await Promise.all([
		getTranslations('footer'),
		getTranslations('nav'),
		getTranslations('common'),
		getTranslations('a11y'),
		getLocale(),
	]);

	const currentLocale = locale as Locale;
	const [brandDay, brandNight] = tCommon('brand').split(/\s+/);
	const navItems = [
		{href: '/', label: tNav('home')},
		{href: '/collections', label: tNav('collections')},
		{href: '/gallery', label: tNav('gallery')},
		{href: '/about', label: tNav('about')},
		{href: '/contacts', label: tNav('contacts')},
	];

	return (
		<footer className={styles.footer}>
			<div className="container">
				<Link href="/" className={styles.brand} aria-label={tCommon('brand')}>
					<span className={styles.wordmark}>
						{brandDay}
						{brandNight ? (
							<>
								{' '}
								<em>{brandNight}</em>
							</>
						) : null}
					</span>
				</Link>

				<div className={styles.top}>
					<p className={styles.about}>{tFooter('about')}</p>
					<div className={styles.cta}>
						<p className={`label ${styles.ctaNote}`}>{tCommon('freeMeasurement')}</p>
						<a href={salon.phoneHref} className={`btn btn--primary ${styles.ctaButton}`}>
							<Phone size={18} />
							<span>{tCommon('call')}</span>
						</a>
					</div>
				</div>

				<div className={styles.grid}>
					<nav className={styles.column} aria-label={tFooter('navLabel')}>
						<h2 className={`kicker kicker--plain ${styles.columnTitle}`}>{tFooter('navLabel')}</h2>
						<ul className={styles.navList}>
							{navItems.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className={`link-underline ${styles.navLink}`}>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.column}>
						<h2 className={`kicker kicker--plain ${styles.columnTitle}`}>
							{tFooter('contactsLabel')}
						</h2>
						<dl className={styles.contactList}>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('addressLabel')}</dt>
								<dd className={styles.contactValue}>
									<address>{salon.addressFull[currentLocale]}</address>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('phoneLabel')}</dt>
								<dd className={styles.contactValue}>
									<a
										href={salon.phoneHref}
										className={styles.phone}
										aria-label={tCommon('phoneAria')}
									>
										{salon.phone}
									</a>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('instagramLabel')}</dt>
								<dd className={styles.contactValue}>
									<a
										href={salon.instagram}
										className={styles.instagram}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Instagram size={16} />
										<span>{salon.instagramHandle}</span>
									</a>
								</dd>
							</div>
						</dl>
					</div>
				</div>

				<div className={styles.bottom}>
					<p>{tFooter('copyright')}</p>
					<p>{tFooter('legal')}</p>
				</div>

				<p className={styles.credit}>
					<span>{tFooter('creditProjectPrefix')} </span>
					<a href={site.digitalBelarus} target="_blank" rel="noopener noreferrer">
						{tFooter('creditProject')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
					<span className={styles.creditSep} aria-hidden="true">
						·
					</span>
					<a href={site.authorUrl} target="_blank" rel="noopener noreferrer">
						{tFooter('creditAuthor')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
					<span className={styles.creditSep} aria-hidden="true">
						·
					</span>
					<a href={site.sourceCode} target="_blank" rel="noopener noreferrer">
						{tFooter('creditSource')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
				</p>
			</div>
		</footer>
	);
}
