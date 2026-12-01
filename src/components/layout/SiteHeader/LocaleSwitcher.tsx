'use client';

import {useLocale} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {localeNames, locales} from '@/i18n/routing';
import styles from './LocaleSwitcher.module.css';

export type LocaleSwitcherProps = {
	/** Accessible name for the language navigation, e.g. "Выбор языка". */
	label: string;
	className?: string;
};

/**
 * RU / BE / EN language switch. A client island because the active locale and
 * the current pathname are read from next-intl on the client; the links keep
 * the visitor on the same page in the chosen language.
 */
export default function LocaleSwitcher({label, className}: LocaleSwitcherProps) {
	const pathname = usePathname();
	const activeLocale = useLocale();

	return (
		<nav
			className={[styles.localeSwitcher, className].filter(Boolean).join(' ')}
			aria-label={label}
		>
			<ul className={styles.list}>
				{locales.map((locale) => {
					const isActive = locale === activeLocale;
					return (
						<li key={locale} className={styles.item}>
							<Link
								href={pathname}
								locale={locale}
								hrefLang={localeNames[locale].htmlLang}
								lang={localeNames[locale].htmlLang}
								aria-current={isActive ? 'true' : undefined}
								className={[styles.link, isActive ? styles.active : ''].filter(Boolean).join(' ')}
							>
								{localeNames[locale].short}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
