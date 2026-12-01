import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'День Ночь — салон штор, карнизов и жалюзи',
		short_name: 'День Ночь',
		description: 'Салон штор, карнизов и жалюзи в Волковыске.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#faf9f5',
		theme_color: '#f2c200',
		icons: [{src: '/icon.svg', sizes: 'any', type: 'image/svg+xml'}],
	};
}
