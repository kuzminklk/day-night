import type {Metadata} from 'next';
import Link from 'next/link';
import {fontVariables} from '@/lib/fonts';
import Logo from '@/components/ui/Logo';
import {ThemeScript} from '@/components/theme/ThemeScript';
import BlindsThemeSwitcher from '@/components/theme/BlindsThemeSwitcher';
import './globals.css';

/**
 * Root not-found document.
 *
 * The root layout lives in a top-level dynamic segment (`[locale]`), so Next.js
 * renders unmatched routes through this file instead of a route-level
 * `not-found.tsx`. It must therefore provide the full document: html, body,
 * fonts, global styles, the no-flash theme script and the theme switch.
 * See docs/decisions/0008-global-not-found-document.md.
 */
export const metadata: Metadata = {
	title: '404 — День Ночь',
	robots: {index: false, follow: false},
};

const copy = {
	ru: {title: 'Страницы нет', text: 'Возможно, она переехала. Вернитесь на главную.', home: 'На главную'},
	be: {title: 'Старонкі няма', text: 'Магчыма, яна пераехала. Вярніцеся на галоўную.', home: 'На галоўную'},
	en: {title: 'Page not found', text: 'It may have moved. Go back to the home page.', home: 'Back home'},
} as const;

const locales = [
	{code: 'ru', label: 'Русский'},
	{code: 'be', label: 'Беларуская'},
	{code: 'en', label: 'English'},
] as const;

export default function GlobalNotFound() {
	return (
		<html lang="ru" className={fontVariables} suppressHydrationWarning>
			<head>
				<ThemeScript />
			</head>
			<body>
				<main id="main">
					<div className="container" style={{paddingBlock: 'var(--section-y)'}}>
						<div
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'space-between',
								gap: 'var(--space-4)',
							}}
						>
							<Link href="/ru" aria-label="День Ночь" style={{display: 'inline-flex'}}>
								<Logo variant="compact" brand="День Ночь" eyebrow="Салон" />
							</Link>
							<BlindsThemeSwitcher
								label="Переключить тему: день или ночь"
								lightLabel="День"
								darkLabel="Ночь"
							/>
						</div>

						<div style={{marginBlockStart: 'var(--space-9)'}}>
							<p className="kicker">
								404 · {copy.ru.title} · {copy.be.title} · {copy.en.title}
							</p>
							<h1
								style={{
									fontFamily: 'var(--font-display)',
									fontWeight: 500,
									fontSize: 'var(--fs-display-xl)',
									lineHeight: 'var(--lh-display)',
									letterSpacing: 'var(--tracking-display)',
									margin: 'var(--space-4) 0 var(--space-8)',
								}}
							>
								404
							</h1>
						</div>

						<div
							style={{
								display: 'grid',
								gap: 'var(--space-6)',
								gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))',
								maxWidth: 'var(--container-narrow)',
							}}
						>
							{locales.map(({code, label}) => (
								<div key={code} lang={code}>
									<p className="label">{label}</p>
									<p style={{fontFamily: 'var(--font-body)', margin: 'var(--space-2) 0 var(--space-4)'}}>
										{copy[code].text}
									</p>
									<Link className="link-underline link-underline--static" href={`/${code}`}>
										{copy[code].home}
									</Link>
								</div>
							))}
						</div>
					</div>
				</main>
			</body>
		</html>
	);
}
