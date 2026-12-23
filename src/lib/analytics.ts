type PostHogClient = {
	capture: (event: string, properties?: Record<string, unknown>) => unknown;
};

type QueuedEvent = {
	event: string;
	properties?: Record<string, unknown>;
};

const MAX_QUEUED_EVENTS = 20;

let posthogClient: PostHogClient | null = null;
const pendingEvents: QueuedEvent[] = [];

export function registerPostHog(instance: PostHogClient | null): void {
	posthogClient = instance;

	if (posthogClient && pendingEvents.length > 0) {
		for (const item of pendingEvents.splice(0, pendingEvents.length)) {
			posthogClient.capture(item.event, item.properties);
		}
	}
}

export function trackEvent(event: string, properties?: Record<string, unknown>): void {
	if (typeof window === 'undefined') return;

	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({ event, ...properties });

	if (posthogClient) {
		posthogClient.capture(event, properties);
	} else if (pendingEvents.length < MAX_QUEUED_EVENTS) {
		pendingEvents.push({ event, properties });
	}
}
