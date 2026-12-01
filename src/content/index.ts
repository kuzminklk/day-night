import {collections} from './collections';
import {gallery} from './gallery';
import {instagramPosts} from './instagram';
import type {Collection, CollectionSlug, GalleryCategory, GalleryItem, InstagramPost} from './types';
import type {Locale} from '@/i18n/routing';
import type {Localized, LocalizedList} from './types';

/** Pick the translation of a localized value for the active locale. */
export function pick(locale: Locale, value: Localized): string {
	return value[locale];
}

/** Pick the translation of a localized list for the active locale. */
export function pickList(locale: Locale, value: LocalizedList): string[] {
	return value[locale];
}

/** All product collections in display order. */
export function getCollections(): Collection[] {
	return collections;
}

/** One collection by slug, or undefined. */
export function getCollection(slug: string): Collection | undefined {
	return collections.find((collection) => collection.slug === slug);
}

/** All gallery works in display order. */
export function getGallery(): GalleryItem[] {
	return gallery;
}

/** Gallery works of one category. */
export function getGalleryByCategory(category: GalleryCategory): GalleryItem[] {
	return gallery.filter((item) => item.category === category);
}

/** Curated Instagram posts for the feed section, newest first. */
export function getInstagramPosts(): InstagramPost[] {
	return instagramPosts;
}

export type {Collection, CollectionSlug, GalleryCategory, GalleryItem, InstagramPost};
