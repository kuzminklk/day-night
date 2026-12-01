/**
 * Content contracts for the «День Ночь» website.
 *
 * These tests guard the data layer (`src/content/**`) and its relationship with
 * the committed photography (`public/images/**`, `docs/content/*`). They are the
 * automated part of the acceptance criteria in docs/specs/content-model.md,
 * collections.md and gallery.md.
 *
 * When a content module is intentionally empty (it is being filled by another
 * team), the corresponding tests fail with a message that says what is missing.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {readdir} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {describe, expect, it} from 'vitest';

import {collections, collectionSlugs} from '@/content/collections';
import {gallery} from '@/content/gallery';
import {images} from '@/content/images';
import {instagramPosts} from '@/content/instagram';
import {salon} from '@/content/salon';
import {getCollection, getCollections, getGallery, getGalleryByCategory, getInstagramPosts, pick, pickList} from '@/content/index';
import type {GalleryCategory, ImageAsset, Localized, LocalizedList} from '@/content/types';
import {locales} from '@/i18n/routing';

const PROJECT_ROOT = process.cwd();
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

const EXPECTED_SLUGS = ['bamboo-wood', 'roller-blinds', 'plisse', 'curtain-rods'] as const;
const COLLECTION_INDEXES = ['01', '02', '03', '04'] as const;
const GALLERY_CATEGORIES: GalleryCategory[] = ['bamboo-wood', 'roller-blinds', 'plisse-skylight', 'details'];

const INSTAGRAM_CODE = /^[A-Za-z0-9_-]+$/;
const INSTAGRAM_POST_URL = /^https:\/\/www\.instagram\.com\/p\/([A-Za-z0-9_-]+)\/$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// ── Helpers ────────────────────────────────────────────────────────────────

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Assert a value is a complete `Localized` string bundle. */
function expectLocalized(value: unknown, label: string): void {
	expect(isRecord(value), `${label}: expected an object with ru/be/en`).toBe(true);
	if (!isRecord(value)) return;
	expect(Object.keys(value).sort(), `${label}: exactly ru/be/en keys`).toEqual([...locales].sort());
	for (const locale of locales) {
		expect(typeof value[locale], `${label}.${locale}: expected a string`).toBe('string');
		if (typeof value[locale] === 'string') {
			expect(value[locale].trim().length, `${label}.${locale}: must not be empty`).toBeGreaterThan(0);
		}
	}
}

/** Assert a value is a complete `LocalizedList`, aligned across locales. */
function expectLocalizedList(value: unknown, label: string): void {
	expect(isRecord(value), `${label}: expected an object with ru/be/en`).toBe(true);
	if (!isRecord(value)) return;
	expect(Object.keys(value).sort(), `${label}: exactly ru/be/en keys`).toEqual([...locales].sort());
	const lengths = new Set<number>();
	for (const locale of locales) {
		const list = value[locale];
		expect(Array.isArray(list), `${label}.${locale}: expected an array`).toBe(true);
		if (!Array.isArray(list)) continue;
		expect(list.length, `${label}.${locale}: list must not be empty`).toBeGreaterThan(0);
		lengths.add(list.length);
		list.forEach((item, index) => {
			expect(typeof item, `${label}.${locale}[${index}]: expected a string`).toBe('string');
			if (typeof item === 'string') {
				expect(item.trim().length, `${label}.${locale}[${index}]: must not be empty`).toBeGreaterThan(0);
			}
		});
	}
	expect(lengths.size, `${label}: translated lists must have the same length in ru/be/en`).toBe(1);
}

/**
 * Walk any content structure and validate every object that looks like a
 * `Localized` ({ru, be, en} of strings) or a `LocalizedList` ({ru, be, en} of
 * string arrays). This makes the contract cover future content modules too.
 */
function walkLocalized(value: unknown, label: string, visit: (value: unknown, label: string, kind: 'string' | 'list') => void): void {
	if (!isRecord(value)) return;
	const keys = Object.keys(value).sort();
	const looksLocalized = keys.length === locales.length && locales.every((locale) => locale in value);
	if (looksLocalized) {
		const kind = locales.every((locale) => typeof value[locale] === 'string')
			? 'string'
			: locales.every((locale) => Array.isArray(value[locale]))
				? 'list'
				: null;
		if (kind) {
			visit(value, label, kind);
			return;
		}
	}
	for (const [key, child] of Object.entries(value)) walkLocalized(child, `${label}.${key}`, visit);
}

/** Flatten the image registry into `{dotted.key, asset}` pairs. */
function flattenImageRegistry(registry: unknown, prefix = ''): {key: string; asset: ImageAsset}[] {
	if (!isRecord(registry)) return [];
	if (typeof registry.src === 'string') {
		return [{key: prefix, asset: registry as unknown as ImageAsset}];
	}
	return Object.entries(registry).flatMap(([key, child]) => flattenImageRegistry(child, prefix ? `${prefix}.${key}` : key));
}

const imageRegistry = flattenImageRegistry(images);
const registryBySrc = new Map(imageRegistry.map(({asset}) => [asset.src, asset]));

function diskPath(publicSrc: string): string {
	return path.join(PUBLIC_DIR, publicSrc.replace(/^\//, ''));
}

const dimensionsCache = new Map<string, {width: number; height: number}>();

async function actualDimensions(publicSrc: string): Promise<{width: number; height: number}> {
	const cached = dimensionsCache.get(publicSrc);
	if (cached) return cached;
	const metadata = await sharp(diskPath(publicSrc)).metadata();
	expect(metadata.width, `${publicSrc}: missing width`).toBeTypeOf('number');
	expect(metadata.height, `${publicSrc}: missing height`).toBeTypeOf('number');
	const result = {width: metadata.width as number, height: metadata.height as number};
	dimensionsCache.set(publicSrc, result);
	return result;
}

/** Read every file under a directory recursively (relative paths). */
async function listFilesRecursive(dir: string, base = dir): Promise<string[]> {
	const entries = await readdir(dir, {withFileTypes: true});
	const files = await Promise.all(
		entries.map(async (entry) => {
			const full = path.join(dir, entry.name);
			return entry.isDirectory() ? listFilesRecursive(full, base) : [path.relative(base, full)];
		}),
	);
	return files.flat();
}

/** Source text of all content modules, keyed by file name. */
function contentModuleSources(): Record<string, string> {
	const dir = path.join(PROJECT_ROOT, 'src', 'content');
	return Object.fromEntries(
		readdirSync(dir)
			.filter((file) => file.endsWith('.ts'))
			.map((file) => [file, readFileSync(path.join(dir, file), 'utf8')]),
	);
}

const PRICE_PATTERN = /\bBYN\b|\b\d[\d\s.,]*\s*(?:руб(?:л|лей|\.)?|р\.(?:\s|$))/i;
const PHONE_DIGITS_PATTERN = /\+?375[\s-]?29[\s-]?786[\s-]?19[\s-]?56/;
const FORBIDDEN_FACT_PATTERNS: {pattern: RegExp; what: string}[] = [
	{pattern: /час(?:ы)? работы|графік працы|opening hours/i, what: 'opening hours'},
	{pattern: /рейтинг|\brating\b|звёзд|stars rating/i, what: 'ratings'},
	{pattern: /отзыв(?:ы|ов)?\b|\breviews?\b/i, what: 'reviews'},
	{pattern: /наград(?:а|ы|у)|award(?:s|ed)?\b/i, what: 'awards'},
	{pattern: /основан[а]? в|\bfounded in\b/i, what: 'founding year'},
];

// ── Locale coverage ────────────────────────────────────────────────────────

describe('content model: localized contract', () => {
	it('validates every Localized string in collections, gallery, instagram and salon', () => {
		walkLocalized({collections, gallery, instagramPosts, salon}, 'content', (value, label, kind) => {
			if (kind === 'string') expectLocalized(value, label);
			else expectLocalizedList(value, label);
		});
	});

	it('pick() and pickList() return the requested locale', () => {
		const localized: Localized = {ru: 'ru-value', be: 'be-value', en: 'en-value'};
		const localizedList: LocalizedList = {ru: ['ru'], be: ['be'], en: ['en']};
		for (const locale of locales) {
			expect(pick(locale, localized)).toBe(`${locale}-value`);
			expect(pickList(locale, localizedList)).toEqual([locale]);
		}
	});
});

// ── Collections ────────────────────────────────────────────────────────────

describe('collections', () => {
	it('defines exactly the four collections in display order', () => {
		expect(collectionSlugs).toEqual([...EXPECTED_SLUGS]);
		expect(collections.map((collection) => collection.slug)).toEqual([...EXPECTED_SLUGS]);
		expect(new Set(collectionSlugs).size, 'collection slugs must be unique').toBe(EXPECTED_SLUGS.length);
	});

	it('numbers the collections 01–04 in display order', () => {
		expect(collections.map((collection) => collection.index)).toEqual([...COLLECTION_INDEXES]);
	});

	it('resolves collections through the content getters', () => {
		expect(getCollections()).toBe(collections);
		for (const slug of EXPECTED_SLUGS) {
			expect(getCollection(slug)?.slug, `getCollection('${slug}')`).toBe(slug);
		}
		expect(getCollection('unknown-collection')).toBeUndefined();
	});

	it('has complete tri-lingual copy for every collection', () => {
		for (const collection of collections) {
			const label = `collections.${collection.slug}`;
			expectLocalized(collection.title, `${label}.title`);
			expectLocalized(collection.tagline, `${label}.tagline`);
			expectLocalized(collection.description, `${label}.description`);
			expectLocalizedList(collection.products, `${label}.products`);
			expect(collection.features.length, `${label}.features must have at least four items`).toBeGreaterThanOrEqual(4);
			collection.features.forEach((feature, index) => {
				expectLocalized(feature.title, `${label}.features[${index}].title`);
				expectLocalized(feature.text, `${label}.features[${index}].text`);
			});
			expect(collection.facts.length, `${label}.facts must have at least three verified facts`).toBeGreaterThanOrEqual(3);
			collection.facts.forEach((fact, index) => {
				expectLocalized(fact.label, `${label}.facts[${index}].label`);
				expectLocalized(fact.value, `${label}.facts[${index}].value`);
			});
		}
	});

	it('ships the curtain-rods collection without photography (typographic card)', () => {
		const curtainRods = collections.find((collection) => collection.slug === 'curtain-rods');
		expect(curtainRods, 'curtain-rods collection').toBeDefined();
		expect(curtainRods?.picture, 'curtain-rods.picture must stay undefined per docs/specs/collections.md').toBeUndefined();
	});

	it('resolves every collection picture to a registered, existing file', async () => {
		for (const collection of collections) {
			const picture = collection.picture;
			if (!picture) continue;
			expectLocalized(picture.alt, `collections.${collection.slug}.picture.alt`);
			expect(registryBySrc.has(picture.image.src), `collections.${collection.slug}: ${picture.image.src} is not in src/content/images.ts`).toBe(true);
			expect(existsSync(diskPath(picture.image.src)), `collections.${collection.slug}: missing file public${picture.image.src}`).toBe(true);
		}
	});
});

// ── Gallery ────────────────────────────────────────────────────────────────

describe('gallery', () => {
	it('contains the curated portfolio (~20 works)', () => {
		expect(gallery.length, 'src/content/gallery.ts is empty: the gallery page owner must fill it with the curated works').toBeGreaterThanOrEqual(18);
	});

	it('has unique ids and known categories', () => {
		const ids = gallery.map((item) => item.id);
		expect(new Set(ids).size, 'gallery item ids must be unique').toBe(ids.length);
		for (const item of gallery) {
			expect(item.id.trim().length, 'gallery item id must not be empty').toBeGreaterThan(0);
			expect(GALLERY_CATEGORIES, `gallery.${item.id}: unknown category "${item.category}"`).toContain(item.category);
		}
	});

	it('covers every filter category at least once', () => {
		for (const category of GALLERY_CATEGORIES) {
			const count = gallery.filter((item) => item.category === category).length;
			expect(count, `gallery category "${category}" has no works (the filter chip would open an empty grid)`).toBeGreaterThan(0);
		}
	});

	it('has tri-lingual titles, captions and alt text for every work', () => {
		for (const item of gallery) {
			expectLocalized(item.title, `gallery.${item.id}.title`);
			expectLocalized(item.caption, `gallery.${item.id}.caption`);
			expectLocalized(item.picture.alt, `gallery.${item.id}.picture.alt`);
		}
	});

	it('has valid Instagram shortcodes when present', () => {
		for (const item of gallery) {
			if (item.instagramCode === undefined) continue;
			expect(item.instagramCode, `gallery.${item.id}.instagramCode`).toMatch(INSTAGRAM_CODE);
		}
	});

	it('resolves gallery pictures to registered, existing files', async () => {
		for (const item of gallery) {
			expect(registryBySrc.has(item.picture.image.src), `gallery.${item.id}: ${item.picture.image.src} is not in src/content/images.ts`).toBe(true);
			expect(existsSync(diskPath(item.picture.image.src)), `gallery.${item.id}: missing file public${item.picture.image.src}`).toBe(true);
			const actual = await actualDimensions(item.picture.image.src);
			expect(actual.width, `gallery.${item.id}: declared width`).toBe(item.picture.image.width);
			expect(actual.height, `gallery.${item.id}: declared height`).toBe(item.picture.image.height);
		}
	});

	it('exposes the gallery through the content getters', () => {
		expect(getGallery()).toBe(gallery);
		for (const category of GALLERY_CATEGORIES) {
			const expected = gallery.filter((item) => item.category === category);
			expect(getGalleryByCategory(category)).toEqual(expected);
		}
	});
});

// ── Instagram feed ─────────────────────────────────────────────────────────

describe('instagram feed', () => {
	it('contains the six curated posts from the content model spec', () => {
		expect(instagramPosts.length, 'src/content/instagram.ts must hold six curated posts').toBe(6);
	});

	it('has unique codes and canonical post URLs', () => {
		const codes = instagramPosts.map((post) => post.code);
		expect(new Set(codes).size, 'instagram post codes must be unique').toBe(codes.length);
		for (const post of instagramPosts) {
			expect(post.code, `instagram post code "${post.code}"`).toMatch(INSTAGRAM_CODE);
			const match = INSTAGRAM_POST_URL.exec(post.url);
			expect(match, `instagram.${post.code}: url must be https://www.instagram.com/p/<code>/`).not.toBeNull();
			expect(match?.[1], `instagram.${post.code}: url code must match the post code`).toBe(post.code);
		}
	});

	it('has valid publication dates', () => {
		for (const post of instagramPosts) {
			expect(post.date, `instagram.${post.code}.date must be ISO YYYY-MM-DD`).toMatch(ISO_DATE);
			expect(Number.isNaN(Date.parse(`${post.date}T12:00:00Z`)), `instagram.${post.code}.date is not a real date`).toBe(false);
		}
	});

	it('has tri-lingual captions', () => {
		for (const post of instagramPosts) {
			expectLocalized(post.caption, `instagram.${post.code}.caption`);
		}
	});

	it('resolves post images to registered, existing files', async () => {
		const instagramSources = new Set(flattenImageRegistry(images.instagram).map(({asset}) => asset.src));
		for (const post of instagramPosts) {
			expect(instagramSources.has(post.image.src), `instagram.${post.code}: ${post.image.src} is not under images.instagram`).toBe(true);
			expect(existsSync(diskPath(post.image.src)), `instagram.${post.code}: missing file public${post.image.src}`).toBe(true);
			const actual = await actualDimensions(post.image.src);
			expect(actual.width, `instagram.${post.code}: declared width`).toBe(post.image.width);
			expect(actual.height, `instagram.${post.code}: declared height`).toBe(post.image.height);
		}
	});

	it('exposes the posts through the content getter', () => {
		expect(getInstagramPosts()).toBe(instagramPosts);
	});
});

// ── Image registry ─────────────────────────────────────────────────────────

describe('image registry', () => {
	it('registers every derivative under public/images', async () => {
		const files = (await listFilesRecursive(path.join(PUBLIC_DIR, 'images'))).filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file));
		const unregistered = files
			.map((file) => `/images/${file.split(path.sep).join('/')}`)
			.filter((src) => !registryBySrc.has(src));
		expect(unregistered, 'committed images missing from src/content/images.ts').toEqual([]);
	});

	it('bypasses no broken registry entries: every source resolves to an existing file', () => {
		const missing = imageRegistry
			.filter(({asset}) => !existsSync(diskPath(asset.src)))
			.map(({key, asset}) => `${key} -> public${asset.src}`);
		expect(missing, 'registry entries pointing at files that do not exist').toEqual([]);
	});

	it('declares dimensions that match the actual files', async () => {
		const mismatches: string[] = [];
		for (const {key, asset} of imageRegistry) {
			if (!existsSync(diskPath(asset.src))) continue;
			const actual = await actualDimensions(asset.src);
			if (actual.width !== asset.width || actual.height !== asset.height) {
				mismatches.push(
					`${key} (${asset.src}): declared ${asset.width}x${asset.height}, actual ${actual.width}x${actual.height}`,
				);
			}
		}
		expect(mismatches, 'declared image dimensions must match the committed files').toEqual([]);
	});
});

// ── Salon facts and content discipline ─────────────────────────────────────

describe('salon facts', () => {
	it('publishes the verified phone and UNP', () => {
		expect(salon.phone).toBe('+375 29 786 19 56');
		expect(salon.phoneHref).toBe('tel:+375297861956');
		expect(salon.unp).toBe('590112702');
	});

	it('publishes localized city and address in three languages', () => {
		expectLocalized(salon.city, 'salon.city');
		expectLocalized(salon.address, 'salon.address');
		expectLocalized(salon.addressFull, 'salon.addressFull');
		expect(salon.address.ru).toContain('Ленина');
		expect(salon.address.be).toContain('Леніна');
		expect(salon.address.en.toLowerCase()).toContain('lenina');
	});

	it('links to the salon Instagram profile and a map', () => {
		expect(salon.instagram).toMatch(/^https:\/\/www\.instagram\.com\/day_night_volkovysk\/$/);
		expect(salon.mapHref).toMatch(/^https:\/\/(?:www\.)?google\.[a-z.]+\/maps/);
	});
});

describe('facts discipline (content modules)', () => {
	const sources = contentModuleSources();

	it('never hotlinks Instagram CDN URLs', () => {
		for (const [file, source] of Object.entries(sources)) {
			expect(source, `${file}: must not hotlink Instagram CDN images`).not.toMatch(/cdninstagram|scontent[.-]|instagram\.com\/[^"']*\.(?:jpe?g|webp|png)/i);
		}
	});

	it('does not hardcode prices', () => {
		for (const [file, source] of Object.entries(sources)) {
			const offending = source
				.split('\n')
				.map((line, index) => ({line, number: index + 1}))
				.filter(({line}) => PRICE_PATTERN.test(line));
			expect(offending.map(({line, number}) => `${file}:${number}: ${line.trim()}`), `${file}: prices are not published`).toEqual([]);
		}
	});

	it('keeps the salon phone in salon.ts only', () => {
		for (const [file, source] of Object.entries(sources)) {
			if (file === 'salon.ts') continue;
			expect(source, `${file}: the phone number is a salon fact and belongs in salon.ts`).not.toMatch(PHONE_DIGITS_PATTERN);
		}
	});

	it('publishes no invented facts (hours, ratings, reviews, awards, founding year)', () => {
		const texts = Object.values(sources);
		for (const {pattern, what} of FORBIDDEN_FACT_PATTERNS) {
			const hit = texts.find((text) => pattern.test(text));
			expect(hit, `content modules mention ${what}, which docs/content/sources.md does not verify`).toBeUndefined();
		}
	});
});

// ── Photography provenance ─────────────────────────────────────────────────

describe('photography provenance', () => {
	const creditsPath = path.join(PROJECT_ROOT, 'docs', 'content', 'image-credits.md');

	it('credits every committed photo in docs/content/image-credits.md', async () => {
		expect(existsSync(creditsPath), 'docs/content/image-credits.md is missing').toBe(true);
		const credits = readFileSync(creditsPath, 'utf8');
		const files = (await listFilesRecursive(path.join(PUBLIC_DIR, 'images'))).filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file));
		const uncredited = files
			.map((file) => `/images/${file.split(path.sep).join('/')}`)
			.filter((src) => !credits.includes(src));
		expect(uncredited, 'photos committed without a provenance row in docs/content/image-credits.md').toEqual([]);
	});

	it('credits point at files that exist', async () => {
		const credits = readFileSync(creditsPath, 'utf8');
		const referenced = [...credits.matchAll(/`?(\/images\/[^`|\s)]+\.(?:jpe?g|png|webp|avif))`?/gi)].map((match) => match[1]);
		expect(referenced.length, 'image-credits.md must reference the derivatives').toBeGreaterThan(0);
		const missing = referenced.filter((src) => !existsSync(diskPath(src)));
		expect(missing, 'image credits referencing deleted files').toEqual([]);
	});

	it('uses only the salon Instagram as the source of photography', () => {
		const credits = readFileSync(creditsPath, 'utf8');
		for (const match of credits.matchAll(/https:\/\/www\.instagram\.com\/p\/([A-Za-z0-9_-]+)\//g)) {
			expect(match[1], 'image credits must link to real Instagram post codes').toMatch(INSTAGRAM_CODE);
		}
	});
});
