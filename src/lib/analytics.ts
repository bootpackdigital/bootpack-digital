type PostHogClient = {
	capture: (event: string, properties?: Record<string, unknown>) => unknown;
};

let posthogClient: PostHogClient | null = null;

export function registerPostHog(instance: PostHogClient | null): void {
	posthogClient = instance;
}

export function trackEvent(event: string, properties?: Record<string, unknown>): void {
	if (typeof window === 'undefined') return;

	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({ event, ...properties });

	posthogClient?.capture(event, properties);
}
