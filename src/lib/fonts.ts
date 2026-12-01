import {Manrope, Playfair_Display} from 'next/font/google';

/** Display serif: editorial headlines, statements and the wordmark accent. */
export const playfair = Playfair_Display({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700', '800', '900'],
	style: ['normal', 'italic'],
	variable: '--font-playfair',
	display: 'swap',
});

/** UI and body sans: navigation, labels, paragraphs. */
export const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	weight: ['300', '400', '500', '600', '700'],
	variable: '--font-manrope',
	display: 'swap',
});

/** Class list that exposes both font variables to the document. */
export const fontVariables = `${playfair.variable} ${manrope.variable}`;
