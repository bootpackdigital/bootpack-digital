<script lang="ts">
	import { resolve } from '$app/paths';
	import Breadcrumbs from '../../../components/breadcrumbs.svelte';
	import ContactBanner from '../../../components/contact-banner.svelte';
	import LinkArrow from '../../../components/link-arrow.svelte';
	import Seo from '../../../components/seo.svelte';
	import TopoHeroBg from '../../../components/topo-hero-bg.svelte';
	import { buildCaseStudyJsonLd } from '#lib/seo/schema.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let caseStudy = $derived(data.caseStudy);
	let ogImage = $derived(data.ogImage);
	let relatedServices = $derived(data.relatedServices);

	const jsonLd = $derived(
		buildCaseStudyJsonLd({
			slug: caseStudy.slug,
			title: caseStudy.title,
			description: caseStudy.seoDescription ?? caseStudy.description,
			image: ogImage
		})
	);
</script>

<Seo
	title={caseStudy.seoTitle ?? `${caseStudy.title} | Bootpack Digital`}
	description={caseStudy.seoDescription ?? caseStudy.description}
	canonical="/case-studies/{caseStudy.slug}"
	ogType="article"
	{ogImage}
	ogImageAlt="{caseStudy.title} case study"
	{jsonLd}
/>

<section class="overflow-hidden relative bg-blue-50">
	<TopoHeroBg />
	<div class="relative px-4 pt-8 pb-16 mx-auto max-w-7xl sm:px-6 md:pt-10 md:pb-24 lg:px-8">
		<Breadcrumbs
			items={[{ label: 'Case Studies', href: '/case-studies' }, { label: caseStudy.title }]}
			className="mb-8 md:mb-10"
		/>

		<div class="max-w-4xl">
			<p class="mb-4 text-sm font-bold tracking-[0.18em] text-orange-700 uppercase">Case study</p>
			<h1
				class="text-4xl font-extrabold tracking-tight leading-[1.06] text-navy-700 text-balance sm:text-5xl lg:text-6xl"
			>
				{caseStudy.title}
			</h1>
			<p class="mt-6 max-w-3xl text-xl leading-8 text-navy-600">
				{caseStudy.description}
			</p>

			{#if relatedServices.length > 0}
				<div class="mt-8">
					<p class="text-xs font-bold tracking-[0.16em] text-navy-600 uppercase">Services used</p>
					<ul aria-label="Services used on this project" class="flex flex-wrap gap-2.5 mt-3">
						{#each relatedServices as service (service.slug)}
							<li>
								<a
									class="inline-flex items-center py-1.5 px-3.5 text-sm font-semibold bg-white/90 rounded-full border border-blue-200 transition-colors text-navy-700 hover:border-blue-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
									href={resolve('/services/[slug]', { slug: service.slug })}
								>
									{service.shortTitle}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>

		{#if caseStudy.metrics && caseStudy.metrics.length > 0}
			<h2 class="sr-only">Key outcomes</h2>
			<dl class="grid overflow-hidden gap-px mt-12 rounded-xl md:grid-cols-3 md:mt-16">
				{#each caseStudy.metrics as metric (metric.label)}
					<div class="px-6 py-7 bg-white/85">
						<dt class="text-xs font-bold tracking-[0.16em] text-orange-700 uppercase">
							{metric.label}
						</dt>
						<dd class="mt-2 text-2xl font-bold tracking-tight text-navy-700 xl:text-3xl">
							{metric.value}
						</dd>
					</div>
				{/each}
			</dl>
		{/if}
	</div>
</section>

<section class="overflow-hidden py-16 bg-white lg:py-24">
	<div class="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
		<div class="relative lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
			<div class="relative">
				<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Overview</p>
				<h2 class="mt-3 text-3xl font-extrabold tracking-tight text-navy-700 sm:text-4xl">
					Project highlights
				</h2>

				<dl class="mt-10 space-y-10">
					{#each caseStudy.features as feature (feature.title)}
						<div class="relative">
							<dt>
								<div
									class="flex absolute justify-center items-center w-12 h-12 text-white bg-blue-600 rounded-md"
								>
									{#if feature.icon === 'lightning'}
										<svg
											aria-hidden="true"
											class="w-6 h-6"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M13 10V3L4 14h7v7l9-11h-7z"
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
											/>
										</svg>
									{:else if feature.icon === 'users'}
										<svg
											aria-hidden="true"
											class="w-6 h-6"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
											/>
										</svg>
									{:else}
										<svg
											aria-hidden="true"
											class="w-6 h-6"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M5 13l4 4L19 7"
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
											/>
										</svg>
									{/if}
								</div>
								<p class="ml-16 text-lg font-bold leading-6 text-navy-700">{feature.title}</p>
							</dt>
							<dd class="mt-2 ml-16 text-base leading-7 text-gray-600">
								{feature.description}
							</dd>
						</div>
					{/each}
				</dl>

				<div class="flex flex-wrap gap-x-6 gap-y-3 items-center mt-10">
					<a
						class="inline-flex items-center text-base font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
						href={caseStudy.link}
						rel="noopener noreferrer"
						target="_blank"
					>
						Visit {caseStudy.title}
						<LinkArrow class="ml-2" />
						<span class="sr-only"> (opens a new tab)</span>
					</a>
					{#if caseStudy.appStore}
						<a
							class="inline-flex items-center text-base font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
							href={caseStudy.appStore}
							rel="noopener noreferrer"
							target="_blank"
						>
							App Store
							<LinkArrow class="ml-1.5" />
							<span class="sr-only"> listing for {caseStudy.title} (opens a new tab)</span>
						</a>
					{/if}
					{#if caseStudy.playStore}
						<a
							class="inline-flex items-center text-base font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
							href={caseStudy.playStore}
							rel="noopener noreferrer"
							target="_blank"
						>
							Google Play
							<LinkArrow class="ml-1.5" />
							<span class="sr-only"> listing for {caseStudy.title} (opens a new tab)</span>
						</a>
					{/if}
				</div>
			</div>

			<div class="relative mt-10 lg:mt-0">
				<enhanced:img
					alt="{caseStudy.title} screenshot"
					class="relative mx-auto w-full max-w-lg rounded-lg shadow-lg lg:max-w-none"
					src={caseStudy.image}
				/>
			</div>
		</div>
	</div>
</section>

{#if caseStudy.testimonial}
	<section class="py-16 bg-gray-50 lg:py-20">
		<div class="px-4 mx-auto max-w-3xl sm:px-6 lg:px-8">
			<figure class="text-center">
				<svg
					aria-hidden="true"
					class="mx-auto w-10 h-10 text-blue-600/30"
					fill="currentColor"
					viewBox="0 0 32 32"
				>
					<path
						d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"
					/>
				</svg>
				<blockquote class="mt-6">
					<p class="text-2xl font-medium leading-relaxed text-navy-700 sm:text-3xl sm:leading-relaxed">
						{caseStudy.testimonial.quote}
					</p>
				</blockquote>
				<figcaption class="mt-8">
					<span class="block text-base font-semibold text-navy-700"
						>{caseStudy.testimonial.author}</span
					>
					{#if caseStudy.testimonial.company}
						<span class="block text-base text-gray-600">{caseStudy.testimonial.company}</span>
					{/if}
				</figcaption>
			</figure>
		</div>
	</section>
{/if}

<section class="px-4 py-12 bg-navy-800 sm:px-6 lg:px-8">
	<div
		class="grid gap-6 items-center mx-auto max-w-7xl lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12"
	>
		<div>
			<p class="text-sm font-bold tracking-[0.16em] text-orange-300 uppercase">Next step</p>
			<h2 class="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
				Building something similar? Let's talk through the scope.
			</h2>
		</div>
		<a
			class="inline-flex justify-self-start items-center py-3 px-5 text-base font-semibold bg-white rounded-lg transition-colors text-navy-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
			href={resolve('/contact')}
		>
			Start a conversation
		</a>
	</div>
</section>

{#if caseStudy.sections}
	<section class="overflow-hidden relative py-16 bg-white lg:py-24">
		<div class="relative px-4 mx-auto max-w-4xl sm:px-6 lg:px-8">
			<div class="space-y-20">
				{#each caseStudy.sections as section, i (section.title)}
					<div>
						<p
							aria-hidden="true"
							class="text-center text-sm font-bold tracking-[0.16em] text-orange-700 tabular-nums"
						>
							{String(i + 1).padStart(2, '0')}
						</p>
						<h2
							class="mt-2 text-center text-3xl font-extrabold tracking-tight leading-tight text-navy-700 sm:text-4xl"
						>
							{section.title}
						</h2>
						<div class="mx-auto mt-8 space-y-6 max-w-prose">
							{#each section.content as paragraph (paragraph)}
								<p class="text-lg leading-8 text-gray-600">
									{paragraph}
								</p>
							{/each}
						</div>

						{#if section.image}
							<figure class={section.imageNarrow ? 'mx-auto my-10 max-w-xs' : 'my-10'}>
								<enhanced:img
									alt={section.imageAlt || section.title}
									class="w-full rounded-xl shadow-lg transition-shadow duration-500 hover:shadow-2xl"
									src={section.image}
								/>
							</figure>
						{/if}

						{#if section.images && section.images.length > 0}
							<div class="grid grid-cols-1 gap-8 my-12 md:grid-cols-2">
								{#each section.images as img, i (i)}
									<figure class="relative group">
										<div
											class="overflow-hidden rounded-xl shadow-lg transition-shadow duration-500 hover:shadow-2xl"
										>
											<enhanced:img
												alt="{section.title} Screenshot {i + 1}"
												class="w-full transition-transform duration-700 transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
												src={img}
											/>
										</div>
									</figure>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</section>
{/if}

{#if caseStudy.relatedBlogPost}
	<section class="px-4 py-12 mx-auto max-w-prose sm:px-6 lg:px-8">
		<h2 class="text-2xl font-bold tracking-tight text-navy-700">Related reading</h2>
		<div class="mt-6">
			<a
				class="block p-6 bg-white rounded-xl border border-blue-200 transition-all duration-300 hover:border-blue-400 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
				href={caseStudy.relatedBlogPost.href}
			>
				<p class="text-xl font-semibold text-navy-700">{caseStudy.relatedBlogPost.title}</p>
				<p class="mt-3 text-base leading-7 text-gray-600">{caseStudy.relatedBlogPost.description}</p>
			</a>
		</div>
	</section>
{/if}

<ContactBanner
	textLine1="Have a project in mind?"
	textLine2="Tell us what your team needs to accomplish."
	bgColor="bg-navy-100"
/>
