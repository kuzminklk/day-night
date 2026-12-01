import type {Locale} from '@/i18n/routing';

/** A localized string bundle: Russian is the source, be/en are translations. */
export type Localized = Record<Locale, string>;

/** A localised list of strings. */
export type LocalizedList = Record<Locale, string[]>;

/** A prepared image derivative committed under public/images. */
export type ImageAsset = {
	src: string;
	width: number;
	height: number;
};

/** An image plus its localized alternative text. */
export type Picture = {
	image: ImageAsset;
	alt: Localized;
};

export type CollectionSlug = 'bamboo-wood' | 'roller-blinds' | 'plisse' | 'curtain-rods';

export type Collection = {
	slug: CollectionSlug;
	index: string;
	title: Localized;
	tagline: Localized;
	description: Localized;
	/** The collection card image. Collections without suitable photography omit it. */
	picture?: Picture;
	/** Short product list shown as chips or a two-column list. */
	products: LocalizedList;
	/** Headline features of the collection. */
	features: {title: Localized; text: Localized}[];
	/** Verified practical facts (production time, max size, materials...). */
	facts: {label: Localized; value: Localized}[];
};

export type GalleryCategory = 'bamboo-wood' | 'roller-blinds' | 'plisse-skylight' | 'details';

export type GalleryItem = {
	id: string;
	picture: Picture;
	category: GalleryCategory;
	title: Localized;
	caption: Localized;
	/** Instagram shortcode of the source post, when the photo came from a post. */
	instagramCode?: string;
};

export type InstagramPost = {
	code: string;
	url: string;
	date: string;
	image: ImageAsset;
	caption: Localized;
};
