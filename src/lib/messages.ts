import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';

/**
 * Message catalogues are split into one JSON file per namespace, e.g.
 * `messages/ru/home.json` -> `{ "home": { ... } }`. Splitting keeps the
 * translation work of independent features in separate files.
 */
export type Messages = Record<string, unknown>;

const messagesDir = path.join(process.cwd(), 'messages');

export async function loadMessages(locale: string): Promise<Messages> {
	const dir = path.join(messagesDir, locale);
	const files = (await readdir(dir)).filter((file) => file.endsWith('.json')).sort();
	const merged: Messages = {};

	for (const file of files) {
		const parsed = JSON.parse(await readFile(path.join(dir, file), 'utf8')) as Messages;
		for (const [namespace, value] of Object.entries(parsed)) {
			if (namespace in merged) {
				throw new Error(`Duplicate message namespace "${namespace}" in messages/${locale}/${file}`);
			}
			merged[namespace] = value;
		}
	}

	return merged;
}
