import type {GalleryCategory} from '@/content/types';

/** One gallery card, localised on the server and passed to the client island. */
export type GalleryCard = {
	id: string;
	src: string;
	width: number;
	height: number;
	alt: string;
	title: string;
	caption: string;
	category: GalleryCategory;
	categoryLabel: string;
	/** Public URL of the source Instagram post, when the provenance is known. */
	instagramUrl?: string;
};

/** Strings for the category chips. */
export type GalleryFilterLabels = {
	ariaLabel: string;
	legend: string;
	all: string;
	categories: Record<GalleryCategory, string>;
	/** Template with `{shown}` and `{total}` placeholders. */
	result: string;
};

/** Strings for the card trigger. */
export type GalleryCardLabels = {
	/** Template with a `{title}` placeholder. */
	open: string;
};

/** Strings for the lightbox dialog. */
export type GalleryLightboxLabels = {
	dialogLabel: string;
	close: string;
	prev: string;
	next: string;
	/** Template with `{index}` and `{total}` placeholders. */
	counter: string;
	instagram: string;
	external: string;
	hint: string;
};

/** Fill `{name}` placeholders in a message template. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
	return template.replace(/\{(\w+)\}/g, (match, name: string) =>
		name in values ? String(values[name]) : match,
	);
}
