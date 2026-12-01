import type {ImageAsset} from './types';

/**
 * Registry of prepared image derivatives under `public/images/`.
 * Every derivative is a resized copy of the salon's own Instagram photography;
 * provenance and dates are recorded in docs/content/image-credits.md.
 */
export const images = {
	home: {
		heroDay: {src: '/images/home/hero-day.jpg', width: 1080, height: 1440},
		heroNight: {src: '/images/home/hero-night.jpg', width: 1168, height: 1465},
		conceptDay: {src: '/images/home/concept-day.jpg', width: 1169, height: 1467},
		conceptNight: {src: '/images/home/concept-night.jpg', width: 1080, height: 1343},
		processDetail: {src: '/images/home/process-detail.jpg', width: 1080, height: 1343},
		showroom: {src: '/images/home/showroom.jpg', width: 1080, height: 1440},
		aboutInterior: {src: '/images/home/about-interior.jpg', width: 1080, height: 1440},
		contactsInterior: {src: '/images/home/contacts-interior.jpg', width: 1080, height: 1440},
	},
	collections: {
		blinds: {src: '/images/collections/blinds.jpg', width: 1168, height: 1465},
		rollerBlinds: {src: '/images/collections/roller-blinds.jpg', width: 1240, height: 1653},
		plisse: {src: '/images/collections/plisse.jpg', width: 1390, height: 1853},
	},
	gallery: {
		bambooKitchen: {src: '/images/gallery/bamboo-kitchen.jpg', width: 1080, height: 1345},
		bambooBedroom: {src: '/images/gallery/bamboo-bedroom.jpg', width: 1080, height: 1342},
		bambooLight: {src: '/images/gallery/bamboo-light.jpg', width: 1080, height: 1440},
		bambooLiving: {src: '/images/gallery/bamboo-living.jpg', width: 1080, height: 1440},
		bambooHallway: {src: '/images/gallery/bamboo-hallway.jpg', width: 1400, height: 1866},
		bambooTallWindow: {src: '/images/gallery/bamboo-tall-window.jpg', width: 1080, height: 1440},
		bambooKitchenWindow: {src: '/images/gallery/bamboo-kitchen-window.jpg', width: 1169, height: 1467},
		bambooOffice: {src: '/images/gallery/bamboo-office.jpg', width: 1169, height: 1467},
		bambooDining: {src: '/images/gallery/bamboo-dining.jpg', width: 1168, height: 1465},
		bambooCafe: {src: '/images/gallery/bamboo-cafe.jpg', width: 1169, height: 1467},
		bambooBathroom: {src: '/images/gallery/bamboo-bathroom.jpg', width: 1169, height: 1467},
		bambooBathroomSink: {src: '/images/gallery/bamboo-bathroom-sink.jpg', width: 1168, height: 1465},
		bambooDarkKitchen: {src: '/images/gallery/bamboo-dark-kitchen.jpg', width: 1169, height: 1467},
		plisseSkylight1: {src: '/images/gallery/plisse-skylight-1.jpg', width: 1080, height: 1440},
		plisseSkylight2: {src: '/images/gallery/plisse-skylight-2.jpg', width: 1080, height: 1440},
		plisseSkylight3: {src: '/images/gallery/plisse-skylight-3.jpg', width: 709, height: 945},
		plisseMacro: {src: '/images/gallery/plisse-macro.jpg', width: 1080, height: 1433},
		plisseProfile: {src: '/images/gallery/plisse-profile.jpg', width: 1080, height: 1440},
		plisseFabric: {src: '/images/gallery/plisse-fabric.jpg', width: 1080, height: 1415},
		woodBright: {src: '/images/gallery/wood-bright.jpg', width: 1080, height: 1440},
		bambooHardware: {src: '/images/gallery/bamboo-hardware.jpg', width: 1008, height: 1264},
		woodHalfOpen: {src: '/images/gallery/wood-half-open.jpg', width: 1080, height: 1440},
		rollerDayNight: {src: '/images/gallery/roller-day-night.jpg', width: 1400, height: 1867},
		rollerCassette: {src: '/images/gallery/roller-cassette.jpg', width: 1400, height: 1867},
	},
	instagram: {
		screen: {src: '/images/instagram/post-screen.jpg', width: 960, height: 1280},
		bamboo: {src: '/images/instagram/post-bamboo.jpg', width: 1080, height: 1345},
		office: {src: '/images/instagram/post-office.jpg', width: 1080, height: 1440},
		bambooOffice: {src: '/images/instagram/post-bamboo-office.jpg', width: 1080, height: 1440},
		questions: {src: '/images/instagram/post-questions.jpg', width: 1080, height: 1350},
		rods: {src: '/images/instagram/post-rods.jpg', width: 1080, height: 1350},
	},
	og: {src: '/og/og.jpg', width: 1200, height: 630},
} as const satisfies Record<string, Record<string, ImageAsset> | ImageAsset>;

export type Images = typeof images;
