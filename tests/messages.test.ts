/**
 * Message-catalogue contracts for the «День Ночь» website.
 *
 * Mirrors `scripts/check-i18n.mjs` as a unit test and adds the acceptance
 * criteria from docs/specs/i18n.md: complete leaf-key parity, no empty strings,
 * the shared and page-owned namespaces, one namespace per file, and no
 * untranslated or placeholder copy.
 */
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {beforeAll, describe, expect, it} from 'vitest';

import {loadMessages} from '@/lib/messages';
import {locales} from '@/i18n/routing';

const MESSAGES_DIR = path.join(process.cwd(), 'messages');

/** Shared namespaces every page needs. */
const SHARED_NAMESPACES = ['a11y', 'common', 'footer', 'meta', 'nav', 'theme'] as const;
/** Page-owned namespaces from docs/specs/i18n.md. */
const PAGE_NAMESPACES = ['home', 'collections', 'gallery', 'about', 'contacts'] as const;
const EXPECTED_NAMESPACES = [...SHARED_NAMESPACES, ...PAGE_NAMESPACES] as const;

/** The salon phone is a content fact; only the SEO description may quote it. */
const PHONE_LITERAL = '+375 29 786 19 56';
const PHONE_ALLOWED_NAMESPACES = ['meta'];

const PRICE_PATTERN = /\bBYN\b|\b\d[\d\s.,]*\s*(?:руб(?:л|лей|\.)?|р\.(?:\s|$))/i;
const PLACEHOLDER_PATTERN = /\b(?:TODO|FIXME|XXX|lorem ipsum|placeholder|заглушка|перекласці)\b/i;
const CYRILLIC = /[А-Яа-яЁёІіЎў]/;

/** Brand proper nouns that legitimately stay identical across locales. */
const PROPER_NOUN_ALLOWLIST = [/^День Ночь$/, /^© День Ночь$/, /^Салон «День Ночь»$/, /^Instagram$/, /^Developed by /];

type Catalogue = Record<string, unknown>;

const catalogues: Record<string, Catalogue> = {};
const fileNamespaces: Record<string, string[]> = {};

function flatten(value: unknown, prefix = ''): [string, unknown][] {
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		return Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key));
	}
	return [[prefix, value]];
}

function isAllowedIdentical(value: string, key: string, locale: 'be' | 'en'): boolean {
	if (PROPER_NOUN_ALLOWLIST.some((pattern) => pattern.test(value))) return true;
	// Latin-only strings (fabric names, social network names) are not "untranslated".
	if (!CYRILLIC.test(value)) return true;
	if (key.includes('brand') || key.includes('wordmark') || key.includes('copyright') || key.includes('legal')) return true;
	// Short labels ("Замер", "01 — Салон", "Мансарда") are legitimately identical
	// in Russian and Belarusian; a full sentence is not.
	if (locale === 'be' && value.length <= 24) return true;
	return false;
}

beforeAll(async () => {
	for (const locale of locales) {
		catalogues[locale] = await loadMessages(locale);
		const files = (await readdir(path.join(MESSAGES_DIR, locale))).filter((file) => file.endsWith('.json')).sort();
		fileNamespaces[locale] = files;
	}
});

describe('message catalogues: structure', () => {
	it('loads a non-empty catalogue for every locale', () => {
		for (const locale of locales) {
			expect(Object.keys(catalogues[locale]).length, `messages/${locale} is empty`).toBeGreaterThan(0);
		}
	});

	it('stores exactly one namespace per file, matching the file name', async () => {
		for (const locale of locales) {
			for (const file of fileNamespaces[locale]) {
				const parsed = JSON.parse(await readFile(path.join(MESSAGES_DIR, locale, file), 'utf8')) as Catalogue;
				const keys = Object.keys(parsed);
				expect(keys.length, `messages/${locale}/${file} must hold exactly one top-level namespace`).toBe(1);
				expect(`${keys[0]}.json`, `messages/${locale}/${file}: file name must match its namespace`).toBe(file);
			}
		}
	});

	it('loads the same namespace set in every locale', () => {
		const reference = Object.keys(catalogues[locales[0]]).sort();
		for (const locale of locales.slice(1)) {
			expect(Object.keys(catalogues[locale]).sort(), `namespace mismatch in ${locale}`).toEqual(reference);
		}
	});

	it('has every shared and page-owned namespace from docs/specs/i18n.md', () => {
		for (const locale of locales) {
			const missing = EXPECTED_NAMESPACES.filter((namespace) => !(namespace in catalogues[locale]));
			expect(missing, `messages/${locale}: missing namespaces ${missing.join(', ')}`).toEqual([]);
		}
	});
});

describe('message catalogues: parity', () => {
	it('has identical leaf-key trees in ru, be and en', () => {
		const reference = new Set(flatten(catalogues[locales[0]]).map(([key]) => key));
		const problems: string[] = [];
		for (const locale of locales) {
			if (locale === locales[0]) continue;
			const actual = new Set(flatten(catalogues[locale]).map(([key]) => key));
			for (const key of reference) if (!actual.has(key)) problems.push(`missing ${locale}: ${key}`);
			for (const key of actual) if (!reference.has(key)) problems.push(`extra ${locale}: ${key}`);
		}
		expect(problems, 'leaf-key parity across ru/be/en').toEqual([]);
	});

	it('has no empty or whitespace-only message values', () => {
		const problems: string[] = [];
		for (const locale of locales) {
			for (const [key, value] of flatten(catalogues[locale])) {
				if (typeof value === 'string' && value.trim().length === 0) problems.push(`${locale}: ${key}`);
			}
		}
		expect(problems, 'empty message values').toEqual([]);
	});

	it('leaves are strings or string arrays only', () => {
		const problems: string[] = [];
		for (const locale of locales) {
			for (const [key, value] of flatten(catalogues[locale])) {
				const ok = typeof value === 'string' || (Array.isArray(value) && value.every((item) => typeof item === 'string'));
				if (!ok) problems.push(`${locale}: ${key} (${typeof value})`);
			}
		}
		expect(problems, 'message leaves must be user-facing strings').toEqual([]);
	});
});

describe('message catalogues: copy discipline', () => {
	it('contains no placeholders or untranslated TODO markers', () => {
		const problems: string[] = [];
		for (const locale of locales) {
			for (const [key, value] of flatten(catalogues[locale])) {
				if (typeof value === 'string' && PLACEHOLDER_PATTERN.test(value)) problems.push(`${locale}: ${key}`);
			}
		}
		expect(problems, 'placeholder copy in messages').toEqual([]);
	});

	it('does not publish prices', () => {
		const problems: string[] = [];
		for (const locale of locales) {
			for (const [key, value] of flatten(catalogues[locale])) {
				if (typeof value === 'string' && PRICE_PATTERN.test(value)) problems.push(`${locale}: ${key}`);
			}
		}
		expect(problems, 'prices do not belong in the message catalogues').toEqual([]);
	});

	it('keeps the salon phone out of the copy (it is a content fact)', () => {
		const problems: string[] = [];
		for (const locale of locales) {
			for (const [key, value] of flatten(catalogues[locale])) {
				if (typeof value !== 'string') continue;
				if (!value.includes(PHONE_LITERAL)) continue;
				const namespace = key.split('.')[0];
				if (!PHONE_ALLOWED_NAMESPACES.includes(namespace)) problems.push(`${locale}: ${key}`);
			}
		}
		expect(problems, 'the phone number must come from src/content/salon.ts, not from messages').toEqual([]);
	});

	it('translates the page-owned namespaces instead of shipping Russian copy in en/be', () => {
		const problems: string[] = [];
		for (const namespace of PAGE_NAMESPACES) {
			const ru = catalogues.ru[namespace];
			if (ru === undefined) continue; // reported by the namespace test above
			const ruLeaves = new Map(flatten(ru));
			for (const locale of ['be', 'en'] as const) {
				const leaves = new Map(flatten(catalogues[locale][namespace]));
				for (const [key, value] of leaves) {
					const source = ruLeaves.get(key);
					if (typeof value !== 'string' || typeof source !== 'string') continue;
					if (value !== source) continue;
					if (isAllowedIdentical(value, key, locale)) continue;
					problems.push(`${locale}: ${namespace}.${key} is identical to the Russian source`);
				}
			}
		}
		expect(problems, 'untranslated message values').toEqual([]);
	});
});
