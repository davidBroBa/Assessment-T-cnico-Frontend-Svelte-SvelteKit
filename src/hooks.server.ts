import type { Handle } from '@sveltejs/kit/hooks';
import { SECURITY_HEADERS } from './security-headers.js';

/** Adds security headers to every page and API response. */
export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	for (const [header, value] of Object.entries(SECURITY_HEADERS)) {
		if (!response.headers.has(header)) response.headers.set(header, value);
	}
	return response;
};
