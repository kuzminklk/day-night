import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {type Locale} from '@/i18n/routing';
import {salon} from '@/content/salon';
import BlindsThemeSwitcher from '@/components/theme/BlindsThemeSwitcher';
import Logo from '@/components/ui/Logo';
import {Phone} from '@/components/ui/Icons';
import LocaleSwitcher from './LocaleSwitcher';
import MobileMenu from './MobileMenu';
import PrimaryNav, {type NavItem} from './PrimaryNav';
import styles from './SiteHeader.module.css';

/**
 * Sticky site header: wordmark left, primary navigation centred, utility
 * actions right (language, blinds theme switch, phone) and a full-screen menu
 * below the compact breakpoint.
 *
 * Server component; the only client islands are the interactive controls:
 * PrimaryNav (aria-current), LocaleSwitcher, BlindsThemeSwitcher and MobileMenu.
 */
export default async function SiteHeader() {
	const [tNav, tCommon, tTheme, tA11y, locale] = await Promise.all([
		getTranslations('nav'),
		getTranslations('common'),
		getTranslations('theme'),
		getTranslations('a11y'),
		getLocale(),
	]);

	const navItems: readonly NavItem[] = [
		{href: '/', label: tNav('home')},
		{href: '/collections', label: tNav('collections')},
		{href: '/gallery', label: tNav('gallery')},
		{href: '/about', label: tNav('about')},
		{href: '/contacts', label: tNav('contacts')},
	];
	const address = salon.addressFull[locale as Locale];

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link href="/" className={styles.brand} aria-label={tCommon('brand')}>
					<Logo variant="compact" brand={tCommon('brand')} eyebrow={tCommon('logoEyebrow')} />
				</Link>

				<PrimaryNav items={navItems} label={tNav('ariaLabel')} className={styles.nav} />

				<div className={styles.actions}>
					<LocaleSwitcher label={tA11y('languageSwitcher')} className={styles.locale} />
					<BlindsThemeSwitcher
						label={tA11y('themeToggle')}
						lightLabel={tTheme('light')}
						darkLabel={tTheme('dark')}
						className={styles.theme}
					/>
					<a href={salon.phoneHref} className={styles.phone} aria-label={tCommon('phoneAria')}>
						<Phone size={18} />
						<span className={styles.phoneNumber}>{salon.phone}</span>
					</a>
					<MobileMenu
						items={navItems}
						navLabel={tNav('ariaLabel')}
						openLabel={tNav('openMenu')}
						closeLabel={tNav('closeMenu')}
						languageLabel={tA11y('languageSwitcher')}
						phone={salon.phone}
						phoneHref={salon.phoneHref}
						phoneAria={tCommon('phoneAria')}
						address={address}
						instagramLabel={tCommon('instagram')}
						instagramHref={salon.instagram}
					/>
				</div>
			</div>
		</header>
	);
}
