import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {type Locale} from '@/i18n/routing';
import {salon} from '@/content/salon';
import Logo from '@/components/ui/Logo';
import {Instagram, Phone} from '@/components/ui/Icons';
import styles from './SiteFooter.module.css';

/**
 * Site footer: oversized wordmark, short salon description, call to action,
 * navigation and contact columns, then legal and credit lines.
 *
 * Server component; every visible string comes from the `footer`, `nav` and
 * `common` message namespaces, and the facts come from src/content/salon.ts.
 */
export default async function SiteFooter() {
	const [tFooter, tNav, tCommon, locale] = await Promise.all([
		getTranslations('footer'),
		getTranslations('nav'),
		getTranslations('common'),
		getLocale(),
	]);

	const currentLocale = locale as Locale;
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
					<Logo brand={tCommon('brand')} variant="compact" />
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
					<p className={styles.credit}>{tCommon('developedBy')}</p>
				</div>
			</div>
		</footer>
	);
}
