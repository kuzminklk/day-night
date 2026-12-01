import {images} from './images';
import type {InstagramPost} from './types';

/**
 * Curated Instagram posts for the feed section: real posts from the salon's
 * public profile, newest first. Each item references `src/content/images.ts`;
 * the captions describe the post's own material (see docs/content/image-credits.md).
 * Dates are the posts' publication dates.
 */
export const instagramPosts: InstagramPost[] = [
	{
		code: 'DeOhuBpCIn0',
		url: 'https://www.instagram.com/p/DeOhuBpCIn0/',
		date: '2026-10-08',
		image: images.instagram.screen,
		caption: {
			ru: 'Белый Скрин: образцы ткани для рулонных штор.',
			be: 'Белы Скрын: узоры тканіны для рулонных штор.',
			en: 'White Screen fabric for roller blinds, with samples.',
		},
	},
	{
		code: 'Dda98fwCCVL',
		url: 'https://www.instagram.com/p/Dda98fwCCVL/',
		date: '2026-09-18',
		image: images.instagram.bamboo,
		caption: {
			ru: 'Бамбуковые жалюзи на кухне: тёплый оттенок и мягкий дневной свет.',
			be: 'Бамбукавыя жалюзі на кухні: цёплае адценне і мяккае дзённае святло.',
			en: 'Bamboo blinds in a kitchen: warm tone, soft daylight.',
		},
	},
	{
		code: 'DdTZOudCAle',
		url: 'https://www.instagram.com/p/DdTZOudCAle/',
		date: '2026-09-15',
		image: images.instagram.office,
		caption: {
			ru: 'Бамбуковые жалюзи на высоких окнах: свет и приватность.',
			be: 'Бамбукавыя жалюзі на высокіх вокнах: святло і прыватнасць.',
			en: 'Bamboo blinds on tall windows: light and privacy.',
		},
	},
	{
		code: 'Db5UzdnCGMY',
		url: 'https://www.instagram.com/p/Db5UzdnCGMY/',
		date: '2026-08-11',
		image: images.instagram.bambooOffice,
		caption: {
			ru: 'Бамбуковые жалюзи и деревянные панели: натуральные оттенки в интерьере.',
			be: 'Бамбукавыя жалюзі і драўляныя панэлі: натуральныя адценні ў інтэр’еры.',
			en: 'Bamboo blinds and wood panelling: natural tones in an interior.',
		},
	},
	{
		code: 'DanVJdcCKsj',
		url: 'https://www.instagram.com/p/DanVJdcCKsj/',
		date: '2026-07-10',
		image: images.instagram.questions,
		caption: {
			ru: '4 вопроса при заказе жалюзи из дерева.',
			be: '4 пытанні пры заказе жалюзі з дрэва.',
			en: 'Four questions when ordering wooden blinds.',
		},
	},
	{
		code: 'DZKit6yIorJ',
		url: 'https://www.instagram.com/p/DZKit6yIorJ/',
		date: '2026-06-04',
		image: images.instagram.rods,
		caption: {
			ru: 'Оконные карнизы: металлические, потолочные и трековые системы.',
			be: 'Аконныя карнізы: металічныя, столкавыя і трэкавыя сістэмы.',
			en: 'Window curtain rods: metal, ceiling and track systems.',
		},
	},
];
