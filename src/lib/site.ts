/** Deployment-level site metadata that is not user-facing copy. */
export const site = {
	url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://day-night-nu.vercel.app',
	name: 'Day Night',
	ogImage: '/og/og.jpg',
	ogImageWidth: 1200,
	ogImageHeight: 630,
	instagram: 'https://www.instagram.com/day_night_volkovysk/',
} as const;
