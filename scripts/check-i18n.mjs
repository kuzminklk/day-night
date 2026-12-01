#!/usr/bin/env node
/**
 * Verifies that every message namespace exists in every locale with exactly the
 * same leaf-key tree. Run with `pnpm check:i18n`.
 */
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';

const locales = ['ru', 'be', 'en'];
const messagesRoot = path.join(process.cwd(), 'messages');

const leaves = (value, prefix = '') =>
	Object.entries(value).flatMap(([key, child]) => {
		const next = prefix ? `${prefix}.${key}` : key;
		return child && typeof child === 'object' && !Array.isArray(child)
			? leaves(child, next)
			: [next];
	});

const loadLocale = async (locale) => {
	const dir = path.join(messagesRoot, locale);
	const files = (await readdir(dir)).filter((file) => file.endsWith('.json')).sort();
	const catalogues = {};
	for (const file of files) {
		const parsed = JSON.parse(await readFile(path.join(dir, file), 'utf8'));
		for (const [namespace, value] of Object.entries(parsed)) {
			if (namespace in catalogues) {
				throw new Error(`Duplicate namespace "${namespace}" in messages/${locale}/${file}`);
			}
			catalogues[namespace] = value;
		}
	}
	return catalogues;
};

const catalogues = Object.fromEntries(
	await Promise.all(locales.map(async (locale) => [locale, await loadLocale(locale)])),
);

const sourceLeaves = new Set(leaves(catalogues.ru));
const problems = [];

for (const locale of locales) {
	if (locale === 'ru') continue;
	const localeLeaves = new Set(leaves(catalogues[locale]));
	for (const key of sourceLeaves) {
		if (!localeLeaves.has(key)) problems.push(`missing ${locale}: ${key}`);
	}
	for (const key of localeLeaves) {
		if (!sourceLeaves.has(key)) problems.push(`extra ${locale}: ${key}`);
	}
	const sourceNamespaces = Object.keys(catalogues.ru).sort();
	const localeNamespaces = Object.keys(catalogues[locale]).sort();
	if (sourceNamespaces.join() !== localeNamespaces.join()) {
		problems.push(`namespace mismatch in ${locale}`);
	}
}

if (problems.length) {
	console.error(`i18n check failed with ${problems.length} problem(s):`);
	for (const problem of problems) console.error(`  - ${problem}`);
	process.exit(1);
}

console.log(`i18n check passed: ${sourceLeaves.size} leaf keys across ${locales.length} locales.`);
