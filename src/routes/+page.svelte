<script lang="ts">
	import { resolve } from '$app/paths';
	import { getBookingUrl } from '#lib/booking.js';
	import { caseStudies } from '#lib/data/case-studies.js';
	import { services } from '#lib/data/services.js';
	import Brands from '../components/brands.svelte';
	import ContactBanner from '../components/contact-banner.svelte';
	import LinkArrow from '../components/link-arrow.svelte';
	import Seo from '../components/seo.svelte';
	import TopoHeroBg from '../components/topo-hero-bg.svelte';
	import WhatMakesUsDifferent from '../components/what-makes-us-different.svelte';
	import { buildWebSiteJsonLd } from '#lib/seo/schema.js';

	const facts = [
		{ value: 'Web, apps & software', label: 'What we build' },
		{ value: 'Founder-led', label: "Who you'll work with" },
		{ value: '1 business day', label: 'Typical reply time' }
	];

	const caseStudyMetrics: Record<string, { value: string; label: string }[]> = {
		'wasatch-fabrication': [
			{ value: '< 6 weeks', label: 'Idea to launch' },
			{ value: 'Quotes & Stripe', label: 'Custom portal & billing' }
		],
		'energy-safe-kids': [
			{ value: '30+ partner sites', label: 'One shared platform' },
			{ value: '4 weeks → 1 hour', label: 'Partner onboarding' }
		]
	};

	const featuredSlugs = ['wasatch-fabrication', 'energy-safe-kids'] as const;
	const featuredCaseStudies = featuredSlugs
		.map((slug) => caseStudies.find((study) => study.slug === slug))
		.filter((study) => study !== undefined);

	const featuredTestimonialStudy = caseStudies.find(
		(study) => study.slug === 'wasatch-fabrication' && study.testimonial
	);

	const webSiteJsonLd = buildWebSiteJsonLd();
</script>

<Seo
	title="Custom web and app developer in Utah | Bootpack Digital"
	description="Salt Lake City web and app development studio with 20+ years of experience building custom websites, mobile apps, and web software that just works."
	canonical="/"
	jsonLd={webSiteJsonLd}
/>

<section class="overflow-hidden relative bg-blue-50">
	<TopoHeroBg />
	<div class="relative px-4 py-16 mx-auto max-w-7xl sm:px-6 md:py-24 lg:px-8 lg:py-28">
		<div class="grid gap-8 items-end lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] lg:gap-20">
			<div>
				<p class="mb-5 text-sm font-bold tracking-[0.18em] text-orange-700 uppercase">
					Design and development studio
				</p>
				<h1
					class="max-w-4xl text-4xl font-extrabold tracking-tight leading-[1.04] text-navy-700 text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
				>
					Web design and development experts
					<span class="block text-blue-600">based in Salt Lake City, Utah</span>
				</h1>
			</div>
			<div class="pb-1">
				<p class="max-w-xl text-lg leading-8 text-navy-600">
					We help you build <span class="font-semibold text-navy-700">websites</span>, mobile
					<span class="font-semibold text-navy-700">apps</span>, and custom
					<span class="font-semibold text-navy-700">software</span> that just works.
				</p>
				<div class="flex flex-wrap gap-3 items-center mt-7">
					<a
						class="inline-flex items-center py-3 px-5 text-base font-semibold text-white bg-orange-700 rounded-lg transition-colors hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
						href={resolve('contact')}
					>Request a Free Quote</a>

					<a
						class="inline-flex items-center py-3 px-5 text-base font-semibold text-navy-700 bg-white/90 rounded-lg border border-navy-700 transition-colors hover:bg-navy-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
						href={getBookingUrl('hero')}
						rel="noopener noreferrer"
						target="_blank"
					>
						Book a 30-min call
						<span class="sr-only"> (opens a new tab)</span>
					</a>
				</div>
				<div class="mt-4">
					<a
						class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
						href={resolve('work')}
					>
						See the work we've shipped
						<LinkArrow class="ml-2" />
					</a>
				</div>
			</div>
		</div>

		<dl class="grid overflow-hidden gap-px mt-14 rounded-xl md:grid-cols-3 md:mt-20">
			{#each facts as fact (fact.label)}
				<div class="px-6 py-7 bg-white/80">
					<dt class="text-xs font-bold tracking-[0.16em] text-orange-700 uppercase">
						{fact.label}
					</dt>
					<dd class="mt-2 text-2xl font-bold tracking-tight text-navy-700 xl:text-3xl">
						{fact.value}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<div style="content-visibility: auto; contain-intrinsic-size: auto 900px;">
	<WhatMakesUsDifferent />
</div>

<section class="px-4 py-16 bg-blue-50 sm:px-6 md:py-24 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-7xl">
		<div class="grid gap-6 items-end mb-12 md:grid-cols-[1fr_auto] md:mb-16">
			<div>
				<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Services</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
					Design, web, mobile, and SEO under one roof
				</h2>
			</div>
			<a
				class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600 md:justify-self-end"
				href={resolve('services')}
			>
				Explore all services
				<LinkArrow class="ml-2" />
			</a>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each services as service, i (service.id)}
				<article
					class="relative flex flex-col p-6 bg-white rounded-2xl border border-blue-200 transition-colors group hover:border-blue-400 sm:p-7"
				>
					<div class="flex justify-between items-center">
						<span class="text-xs font-bold tracking-[0.16em] text-orange-700 tabular-nums">
							{String(i + 1).padStart(2, '0')}
						</span>
						<svg
							aria-hidden="true"
							class="size-6 text-blue-600"
							fill="none"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path d={service.path} />
						</svg>
					</div>
					<h3 class="mt-5 text-xl font-bold tracking-tight text-navy-700">
						<a
							class="rounded-sm after:absolute after:inset-0 group-hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
							href="{resolve('services')}#{service.id}"
						>
							{service.shortTitle}
						</a>
					</h3>
					<p class="mt-2 text-base leading-7 text-gray-600">
						{service.shortSummary}
					</p>
					<span
						aria-hidden="true"
						class="inline-flex items-center pt-5 mt-auto text-sm font-semibold text-blue-700 group-hover:text-blue-500"
					>
						See what's included
						<LinkArrow class="ml-1.5" />
					</span>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="px-4 py-16 bg-white sm:px-6 md:py-24 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-7xl">
		<div class="grid gap-6 items-end mb-12 md:grid-cols-[1fr_auto] md:mb-16">
			<div>
				<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Case studies</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
					Real builds and measurable outcomes
				</h2>
			</div>
			<a
				class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600 md:justify-self-end"
				href={resolve('case-studies')}
			>
				Read all case studies
				<LinkArrow class="ml-2" />
			</a>
		</div>

		<div class="grid gap-8 lg:grid-cols-2 lg:gap-10">
			{#each featuredCaseStudies as study (study.slug)}
				{@const metrics = caseStudyMetrics[study.slug] ?? []}
				<article
					class="relative flex overflow-hidden flex-col bg-blue-50 rounded-2xl border border-blue-200 group"
				>
					<div class="overflow-hidden bg-blue-100">
						<enhanced:img
							alt=""
							class="object-cover w-full transition-transform duration-500 ease-out aspect-[16/10] group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
							loading="lazy"
							sizes="(min-width: 1280px) 592px, (min-width: 1024px) calc(50vw - 48px), calc(100vw - 32px)"
							src={study.image}
						/>
					</div>

					<div class="flex flex-col flex-1 p-6 sm:p-8">
						<h3 class="text-2xl font-bold tracking-tight text-navy-700 sm:text-3xl">
							<a
								class="rounded-sm after:absolute after:inset-0 group-hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
								href={resolve(`case-studies/${study.slug}`)}
							>
								{study.title}
							</a>
						</h3>
						<p class="mt-3 text-base leading-7 text-gray-600">
							{study.description}
						</p>

						{#if metrics.length > 0}
							<dl class="grid grid-cols-2 gap-4 pt-5 mt-6 border-t border-blue-200">
								{#each metrics as metric (metric.label)}
									<div>
										<dt class="text-xs font-bold tracking-[0.14em] text-orange-700 uppercase">
											{metric.label}
										</dt>
										<dd class="mt-1 text-lg font-bold tracking-tight text-navy-700 sm:text-xl">
											{metric.value}
										</dd>
									</div>
								{/each}
							</dl>
						{/if}

						<span
							aria-hidden="true"
							class="inline-flex items-center pt-6 mt-auto text-sm font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 group-hover:text-blue-500"
						>
							Read the {study.title} case study
							<LinkArrow class="ml-2" />
						</span>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

{#if featuredTestimonialStudy?.testimonial}
	<section class="px-4 py-16 bg-navy-800 sm:px-6 md:py-24 lg:px-8">
		<div class="mx-auto max-w-4xl">
			<h2 class="text-sm font-bold tracking-[0.16em] text-orange-300 uppercase">Client feedback</h2>
			<figure class="mt-6">
				<blockquote
					class="text-2xl font-semibold tracking-tight leading-snug text-white sm:text-3xl lg:text-4xl lg:leading-tight"
				>
					“{featuredTestimonialStudy.testimonial.quote}”
				</blockquote>
				<figcaption
					class="flex flex-wrap gap-x-6 gap-y-4 justify-between items-center pt-6 mt-8 border-t border-navy-600"
				>
					<div>
						<p class="text-lg font-bold text-white">
							{featuredTestimonialStudy.testimonial.author}
						</p>
						{#if featuredTestimonialStudy.testimonial.company}
							<p class="text-sm text-navy-200">
								{featuredTestimonialStudy.testimonial.company}
							</p>
						{/if}
					</div>
					<a
						class="inline-flex items-center text-sm font-semibold text-white underline decoration-blue-300 underline-offset-4 hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
						href={resolve(`case-studies/${featuredTestimonialStudy.slug}`)}
					>
						See how we built it
						<LinkArrow class="ml-2" />
					</a>
				</figcaption>
			</figure>
		</div>
	</section>
{/if}

<div style="content-visibility: auto; contain-intrinsic-size: auto 600px;">
	<Brands />
</div>
<div style="content-visibility: auto; contain-intrinsic-size: auto 300px;">
	<ContactBanner
		textLine1="Ready to get started?"
		textLine2="Send us a message so we can chat."
		bgColor="bg-navy-100"
	/>
</div>
