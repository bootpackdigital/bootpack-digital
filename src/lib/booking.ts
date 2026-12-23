const BOOKING_BASE_URL =
	'https://bookameetingtime.com/book/michael-bonner/bootpack-project-discussion-198efa';

export function getBookingUrl(utmContent: string): string {
	const params = new URLSearchParams({
		utm_source: 'bootpack_website',
		utm_content: utmContent
	});

	return `${BOOKING_BASE_URL}?${params.toString()}`;
}
