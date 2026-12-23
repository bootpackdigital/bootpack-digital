import type { Handle } from '@sveltejs/kit/hooks';

// Keep in sync with HTML_SECURITY_HEADERS in server.js (which serves prerendered HTML).
export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	response.headers.set(
		'Content-Security-Policy',
		"frame-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com https://td.doubleclick.net; frame-ancestors 'self'"
	);
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	return response;
};
