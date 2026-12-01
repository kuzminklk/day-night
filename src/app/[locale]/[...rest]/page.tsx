import {notFound} from 'next/navigation';

/** Any unknown path inside a locale falls through to the localized 404 page. */
export default function CatchAllPage() {
	notFound();
}
