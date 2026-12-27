<script lang="ts">
	import '../app.css';
	import '@fontsource-variable/figtree';

	import { afterNavigate, beforeNavigate, onNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import FictiveRedirectModal from '../components/fictive-redirect-modal.svelte';
	import Footer from '../components/footer.svelte';
	import Header from '../components/header.svelte';
	import { PUBLIC_POSTHOG_ENABLED } from '$app/env/public';
	import { registerPostHog } from '#lib/analytics.js';

	let { children } = $props();

	// posthog is loaded lazily; hold a reference so the nav hooks below can use it
	let posthogInstance: Awaited<typeof import('posthog-js')>['default'] | null = null;
	let lastPostHogPageviewUrl = '';

	onNavigate((navigation) => {
		if (navigation.shallow && navigation.type === 'goto') return;
		if (!(document as Document).startViewTransition) return;

		return new Promise((resolve) => {
			(document as Document).startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	// beforeNavigate/afterNavigate must be called during component initialisation —
	// not inside onMount or async callbacks — so they live here at the top level.
	if (PUBLIC_POSTHOG_ENABLED !== 'false') {
		beforeNavigate(({ shallow, type }) => {
			if (shallow && type === 'goto') return;

			return posthogInstance?.capture('$pageleave');
		});
	}

	afterNavigate(({ shallow, type }) => {
		if (shallow && type === 'goto') return;

		if (typeof window !== 'undefined') {
			if (type !== 'enter') {
				window.dataLayer = window.dataLayer || [];
				window.dataLayer.push({
					event: 'virtual_page_view',
					page_path: window.location.pathname
				});
			}

			if (PUBLIC_POSTHOG_ENABLED !== 'false' && posthogInstance) {
				lastPostHogPageviewUrl = window.location.href;
				posthogInstance.capture('$pageview');
			}
		}
	});

	onMount(() => {
		import('../functions/printBootpackConsoleInfo').then((m) => m.printBootpackConsoleInfo());

		if (PUBLIC_POSTHOG_ENABLED !== 'false') {
			const initPostHog = () => {
				import('posthog-js').then(({ default: posthog }) => {
					posthog.init('phc_bjb8pFfDLmpxH2XySWdJVgqkqSyoafIqOT3HK9Hh46d', {
						api_host: 'https://g.michaelbonner.dev',
						capture_pageleave: false,
						capture_pageview: false,
						defaults: '2026-05-30',
						ui_host: 'https://us.posthog.com',
						loaded: () => {
							posthogInstance = posthog;
							registerPostHog(posthog);

							if (lastPostHogPageviewUrl !== window.location.href) {
								lastPostHogPageviewUrl = window.location.href;
								posthog.capture('$pageview');
							}
						}
					});
				});
			};

			if ('requestIdleCallback' in window) {
				requestIdleCallback(initPostHog);
			} else {
				setTimeout(initPostHog, 3500);
			}
		}
	});

	const children_render = $derived(children);

	export const ldJson = {
		'@context': 'https://schema.org',
		'@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
		'@id': 'https://bootpackdigital.com/#organization',
		name: 'Bootpack Digital',
		legalName: 'Bootpack Digital, LLC',
		url: 'https://bootpackdigital.com/',
		logo: 'https://bootpackdigital.com/bpd-color-horizontal.png',
		image: 'https://bootpackdigital.com/bpd-color-horizontal.png',
		description:
			'Bootpack Digital is a web and app development agency based in Salt Lake City, Utah. We specialize in custom websites, mobile apps, and web software applications, leveraging 20+ years of experience to help businesses grow.',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Salt Lake City',
			addressRegion: 'UT',
			addressCountry: 'US',
			postalCode: '84171'
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: 40.7608,
			longitude: -111.891
		},
		areaServed: ['Salt Lake City', 'Utah', 'United States'],
		telephone: '+18018395287',
		email: 'hey@bootpackdigital.com',
		priceRange: '$$$',
		founder: {
			'@type': 'Person',
			name: 'Michael Bonner',
			email: 'hey@bootpackdigital.com',
			telephone: '+18018395287',
			sameAs: [
				'https://www.facebook.com/michaelwbonner',
				'https://www.instagram.com/michael__bonner/',
				'https://github.com/michaelbonner'
			]
		},
		foundingDate: '2019',
		sameAs: [
			'https://www.facebook.com/bootpackdigital',
			'https://www.instagram.com/bootpack.digital',
			'https://github.com/bootpackdigital',
			'https://g.page/bootpack',
			'https://www.yelp.com/biz/bootpack-digital-salt-lake-city'
		],
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
				opens: '09:00',
				closes: '18:00'
			}
		],
		contactPoint: [
			{
				'@type': 'ContactPoint',
				telephone: '+18018395287',
				contactType: 'customer service',
				areaServed: 'US',
				availableLanguage: ['English']
			}
		],
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Services',
			itemListElement: [
				{
					name: 'Web Design',
					description: 'Custom web design and development services.'
				},
				{
					name: 'Web Development',
					description: 'Custom web development services.'
				},
				{
					name: 'Web Software Development',
					description: 'Custom web software development services.'
				},
				{
					name: 'Mobile App Development',
					description: 'Custom mobile app development services.'
				},
				{
					name: 'SEO, AEO, and GEO',
					description:
						'Technical SEO, Answer Engine Optimization, and Generative Engine Optimization services.'
				}
			].map((service) => ({
				'@type': 'Offer',
				itemOffered: {
					'@type': 'Service',
					name: service.name,
					description: service.description,
					areaServed: 'United States',
					provider: { '@id': 'https://bootpackdigital.com/#organization' }
				}
			}))
		}
	};
</script>

<svelte:head>
	<script>
		if (typeof window !== 'undefined') {
			function loadGtm() {
				window.dataLayer = window.dataLayer || [];
				window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
				var s = document.createElement('script');
				s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KCZ4PZC';
				s.async = true;
				document.head.appendChild(s);
			}
			if ('requestIdleCallback' in window) {
				requestIdleCallback(loadGtm);
			} else {
				setTimeout(loadGtm, 3500);
			}
		}
	</script>

	{@html `<script type="application/ld+json">${JSON.stringify(ldJson)}</script>`}
</svelte:head>

<div class="tracking-normal leading-normal text-gray-900">
	<div class="p-2 text-right bg-white sr-only">
		<a class="py-1 px-2 border" href="#main-content">Skip to main content</a>
	</div>
	<Header />
	<main id="main-content">
		{@render children_render?.()}
	</main>
	<Footer />

	<FictiveRedirectModal />
</div>
