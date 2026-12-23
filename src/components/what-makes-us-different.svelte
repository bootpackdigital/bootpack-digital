<script lang="ts">
	import { resolve } from '$app/paths';
	import LinkArrow from './link-arrow.svelte';

	type Pillar = {
		title: string;
		body: string;
		path: string;
		pageSpeedLink?: boolean;
	};

	const pillars: Pillar[] = [
		{
			title: '20+ years of experience',
			body: "Experience matters when it comes to building quality software and websites. Working at agencies, in-house, and freelance has given us a breadth of understanding that's hard to come by any other way. We've built large-scale production applications and will bring that knowledge to any project, no matter how big or small.",
			path: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z'
		},
		{
			title: 'Business knowledge',
			body: "We are a business-minded development group. We don't just think about the code. Helping businesses grow has given us an understanding of ROI that allows us to help clients shape their ideas into something customers actually love. Go-to-market strategies can make or break your product. We can help guide you down a path that works for you.",
			path: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0h2m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
		},
		{
			title: 'The latest tech',
			body: 'Blazing fast performance improves conversions. Period. We build on the latest tech to make the customer experience as smooth and reliable as possible. You get a faster, more reliable product; your customers get an experience that keeps them coming back.',
			path: 'M13 10V3L4 14h7v7l9-11h-7z',
			pageSpeedLink: true
		}
	];
</script>

<section class="px-4 py-16 bg-white sm:px-6 md:py-24 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-7xl">
		<div class="grid gap-6 items-end mb-12 md:grid-cols-[1fr_auto] md:mb-16">
			<div>
				<p class="text-sm font-bold tracking-[0.16em] text-orange-700 uppercase">Why Bootpack</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl">
					What we bring to the table
				</h2>
			</div>
			<p class="max-w-md text-base leading-7 text-gray-600 md:text-right">
				We are your go-to experts in design and development, fully invested in your success. Our
				mission is to help your business grow and keep your customers delighted.
			</p>
		</div>

		<div class="grid gap-6 md:grid-cols-3 lg:gap-8">
			{#each pillars as pillar (pillar.title)}
				<div class="p-7 bg-blue-50 rounded-2xl border border-blue-200 sm:p-8">
					<svg
						aria-hidden="true"
						class="size-8 text-blue-600"
						fill="none"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path d={pillar.path} />
					</svg>
					<h3 class="mt-5 text-2xl font-bold tracking-tight text-navy-700">
						{pillar.title}
					</h3>
					<p class="mt-3 text-base leading-7 text-gray-600">
						{pillar.body}
					</p>

					{#if pillar.pageSpeedLink}
						<a
							class="inline-flex gap-2 items-center mt-6 text-sm font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
							href="{resolve('open-source')}#pagespeed"
						>
							See our open-source PageSpeed Score Tracker
							<LinkArrow />
						</a>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>
