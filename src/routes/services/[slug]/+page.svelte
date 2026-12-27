<script lang="ts">
	import { resolve } from '$app/paths';
	import Breadcrumbs from '../../../components/breadcrumbs.svelte';
	import ContactBanner from '../../../components/contact-banner.svelte';
	import ContentListCard from '../../../components/content-list-card.svelte';
	import LinkArrow from '../../../components/link-arrow.svelte';
	import Seo from '../../../components/seo.svelte';
	import TopoHeroBg from '../../../components/topo-hero-bg.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let service = $derived(data.service);
	let relatedCaseStudies = $derived(data.relatedCaseStudies);
	let shippedExamples = $derived(service.shippedExamples ?? []);
	let otherServices = $derived(data.otherServices);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Service',
			name: service.title,
			description: service.seoDescription,
			url: `https://bootpackdigital.com/services/${service.slug}`,
			areaServed: ['Salt Lake City, Utah', 'Utah', 'United States'],
			provider: {
				'@id': 'https://bootpackdigital.com/#organization'
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: service.faqs.map((faq) => ({
				'@type': 'Question',
				name: faq.question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: faq.answer
				}
			}))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Home',
					item: 'https://bootpackdigital.com/'
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: 'Services',
					item: 'https://bootpackdigital.com/services'
				},
				{
					'@type': 'ListItem',
					position: 3,
					name: service.shortTitle,
					item: `https://bootpackdigital.com/services/${service.slug}`
				}
			]
		}
	]);
</script>

<Seo
	title={service.seoTitle}
	description={service.seoDescription}
	canonical="/services/{service.slug}"
	ogImage="/og-services.jpg"
	ogImageAlt="{service.title} | Bootpack Digital"
	{jsonLd}
/>

<section class="overflow-hidden relative bg-blue-50">
	<TopoHeroBg />
	<div class="relative px-4 pt-8 pb-16 mx-auto max-w-7xl sm:px-6 md:pt-10 md:pb-24 lg:px-8 lg:pb-28">
		<Breadcrumbs
			items={[{ label: 'Services', href: '/services' }, { label: service.shortTitle }]}
			className="mb-8 md:mb-10"
		/>

		<div class="grid gap-8 items-end lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)] lg:gap-16">
			<div>
				<div class="flex gap-3 items-center mb-5">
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
					><path d={service.path}></path></svg>
					<p class="text-sm font-bold tracking-[0.18em] text-orange-700 uppercase">
						{service.eyebrow}
					</p>
				</div>
				<h1
					class="max-w-4xl text-4xl font-extrabold tracking-tight leading-[1.06] text-navy-700 text-balance sm:text-5xl lg:text-6xl"
				>
					{service.heroHeadline}
				</h1>
			</div>

			<div class="pb-1">
				<p class="max-w-xl text-lg leading-8 text-navy-600">
					{service.summary}
				</p>
				<div class="flex flex-wrap gap-x-6 gap-y-4 items-center mt-7">
					<a
						class="inline-flex items-center py-3 px-5 text-base font-semibold text-white bg-navy-700 rounded-lg transition-colors hover:bg-navy-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
						href={resolve('/contact')}
					>
						Start a conversation
					</a>
					<a
						class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
						href={resolve('/work')}
					>
						See our work
						<LinkArrow class="ml-2" />
					</a>
				</div>
			</div>
		</div>

		<ul aria-label="Tools and focus areas" class="flex flex-wrap gap-2 mt-10">
			{#each service.tags as tag (tag)}
				<li
					class="py-1.5 px-3 text-sm font-semibold bg-white/90 rounded-full border border-blue-200 text-navy-700"
				>
					{tag}
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="px-4 py-16 bg-white sm:px-6 md:py-24 lg:px-8">
	<div class="grid gap-12 mx-auto max-w-7xl lg:grid-cols-2 lg:gap-20">
		<div>
			<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Deliverables</p>
			<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
				What you get
			</h2>
			<ul class="mt-8 border-t border-blue-200">
				{#each service.deliverables as deliverable (deliverable)}
					<li
						class="flex gap-4 items-start py-4 text-lg leading-7 border-b border-blue-200 text-navy-700"
					>
						<svg
							aria-hidden="true"
							class="mt-1 text-blue-600 size-5 shrink-0"
							fill="none"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2.5"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						><path d="M5 13l4 4L19 7"></path></svg>
						<span>{deliverable}</span>
					</li>
				{/each}
			</ul>
		</div>

		<div class="p-8 rounded-2xl border bg-blue-50 border-blue-200 sm:p-10">
			<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Good fit</p>
			<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
				Who this is for
			</h2>
			<ul class="mt-8 space-y-5">
				{#each service.idealFor as item (item)}
					<li class="flex gap-3.5 items-start text-base leading-7 text-navy-700">
						<span
							aria-hidden="true"
							class="mt-2.5 size-2 rounded-full bg-orange-600 shrink-0"
						></span>
						<span>{item}</span>
					</li>
				{/each}
			</ul>
			<div class="mt-8 pt-6 border-t border-blue-200">
				<a
					class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
					href={resolve('/contact')}
				>
					Talk through your scope
					<LinkArrow class="ml-2" />
				</a>
			</div>
		</div>
	</div>
</section>

{#if relatedCaseStudies.length > 0 || shippedExamples.length > 0}
	<section class="px-4 py-16 bg-blue-50 sm:px-6 md:py-24 lg:px-8">
		<div class="mx-auto max-w-7xl">
			<div class="grid gap-6 items-end mb-12 md:grid-cols-[1fr_auto] md:mb-16">
				<div>
					<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Proof</p>
					<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
						{shippedExamples.length > 0 ? "Work we've shipped" : 'Related case studies'}
					</h2>
				</div>
				<a
					class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600 md:justify-self-end"
					href={resolve('/case-studies')}
				>
					See all case studies
					<LinkArrow class="ml-2" />
				</a>
			</div>

			<div class="grid gap-x-8 gap-y-12 items-start lg:grid-cols-2">
				{#each relatedCaseStudies as study (study.slug)}
					<div class="p-6 bg-white rounded-2xl border border-blue-200">
						<ContentListCard
							class="pt-0 border-t-0"
							description={study.description}
							href={resolve('/case-studies/[slug]', { slug: study.slug })}
							image={study.image}
							linkText="Read the full case study"
							metadata={{ kind: 'label', text: 'Case study' }}
							sizes="(min-width: 1280px) 560px, (min-width: 1024px) calc(50vw - 64px), calc(100vw - 64px)"
							title={study.title}
						/>
						{#if study.appStore || study.playStore}
							<div class="flex flex-wrap gap-x-6 gap-y-3 items-center pt-4 mt-2 border-t border-blue-100">
								{#if study.appStore}
									<a
										class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
										href={study.appStore}
										rel="noopener noreferrer"
										target="_blank"
									>
										App Store
										<LinkArrow class="ml-1.5" />
										<span class="sr-only"> listing for {study.title} (opens a new tab)</span>
									</a>
								{/if}
								{#if study.playStore}
									<a
										class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
										href={study.playStore}
										rel="noopener noreferrer"
										target="_blank"
									>
										Google Play
										<LinkArrow class="ml-1.5" />
										<span class="sr-only"> listing for {study.title} (opens a new tab)</span>
									</a>
								{/if}
							</div>
						{/if}
					</div>
				{/each}

				{#if shippedExamples.length > 0}
					<div class="grid gap-y-12 lg:gap-6">
						{#each shippedExamples as example (example.title)}
							<article class="p-6 bg-white rounded-2xl border border-blue-200">
								<p class="text-xs font-bold tracking-[0.16em] text-orange-700 uppercase">
									{example.eyebrow}
								</p>
								<h3 class="mt-3 text-2xl font-bold tracking-tight leading-tight text-navy-800">
									{example.title}
								</h3>
								<p class="mt-4 text-base leading-7 text-gray-600">{example.description}</p>
								<div class="flex flex-wrap gap-x-6 gap-y-3 items-center mt-6">
									{#each example.links as link (link.href)}
										<a
											class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
											href={link.href}
											rel="noopener noreferrer"
											target="_blank"
										>
											{link.label}
											<LinkArrow class="ml-1.5" />
											<span class="sr-only">
												{link.srContext ? ` ${link.srContext} (opens a new tab)` : ' (opens a new tab)'}
											</span>
										</a>
									{/each}
								</div>
							</article>
						{/each}
					</div>
				{/if}
			</div>
		</div>
	</section>
{/if}

<section class="px-4 py-16 bg-white sm:px-6 md:py-24 lg:px-8">
	<div class="mx-auto max-w-7xl">
		<div class="grid gap-8 items-start lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
			<div>
				<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Questions</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
					Common questions about {service.inlineLabel ?? service.shortTitle.toLowerCase()}
				</h2>
				<p class="mt-5 text-base leading-7 text-gray-600">
					Have a question specific to your timeline, stack, or budget? Send us a note and we'll give
					you a straight answer.
				</p>
				<a
					class="inline-flex items-center mt-6 font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
					href={resolve('/contact')}
				>
					Ask us anything
					<LinkArrow class="ml-2" />
				</a>
			</div>

			<dl class="grid gap-8">
				{#each service.faqs as faq (faq.question)}
					<div class="pb-8 border-b border-blue-200 last:pb-0 last:border-b-0">
						<dt class="text-xl font-bold tracking-tight text-navy-700">{faq.question}</dt>
						<dd class="mt-3 text-base leading-7 text-gray-600">{faq.answer}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<section class="px-4 py-16 bg-blue-50 sm:px-6 md:py-20 lg:px-8">
	<div class="mx-auto max-w-7xl">
		<div class="grid gap-6 items-end mb-10 md:grid-cols-[1fr_auto]">
			<div>
				<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Other services</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
					Everything else under our roof
				</h2>
			</div>
			<a
				class="inline-flex items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600 md:justify-self-end"
				href={resolve('/services')}
			>
				Compare all services
				<LinkArrow class="ml-2" />
			</a>
		</div>

		<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each otherServices as other (other.slug)}
				<li>
					<a
						class="flex flex-col p-6 h-full bg-white rounded-2xl border border-blue-200 transition-colors group hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
						href={resolve('/services/[slug]', { slug: other.slug })}
					>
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
						><path d={other.path}></path></svg>
						<h3
							class="mt-4 text-lg font-bold tracking-tight text-navy-700 group-hover:underline group-hover:decoration-blue-300 group-hover:underline-offset-4"
						>
							{other.shortTitle}
						</h3>
						<p class="mt-2 text-sm leading-6 text-gray-600">{other.shortSummary}</p>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<ContactBanner
	textLine1="Need help with {service.inlineLabel ?? service.shortTitle.toLowerCase()}?"
	textLine2="Tell us what you're trying to ship."
	bgColor="bg-navy-100"
/>
