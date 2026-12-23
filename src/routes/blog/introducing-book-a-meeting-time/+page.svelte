<script lang="ts">
	import ContactBanner from '../../../components/contact-banner.svelte';
	import Seo from '../../../components/seo.svelte';
	import Breadcrumbs from '../../../components/breadcrumbs.svelte';
	import { resolve } from '$app/paths';
	import { formatBlogPostDate } from '#lib/data/blog-posts.js';

	import homepage from '../../../images/bookameetingtime-screenshots/homepage.png?enhanced';
	import demo from '../../../images/bookameetingtime-screenshots/demo.png?enhanced';
	import demoConfirm from '../../../images/bookameetingtime-screenshots/demo-confirm.png?enhanced';
	import howItWorks from '../../../images/bookameetingtime-screenshots/how-it-works.png?enhanced';
	import integrations from '../../../images/bookameetingtime-screenshots/integrations.png?enhanced';
	import pricing from '../../../images/bookameetingtime-screenshots/pricing.png?enhanced';
	import mobileDemo from '../../../images/bookameetingtime-screenshots/mobile-demo.png?enhanced';

	const headline = 'Introducing Book a Meeting Time';
	const datePublished = '2026-12-29';
	const canonical = '/blog/introducing-book-a-meeting-time';
	const articleUrl = `https://bootpackdigital.com${canonical}`;
	const description =
		'Book a Meeting Time gives you one booking link backed by your Google, Microsoft, and Apple calendars, with Zoom, Google Meet, or Teams built in.';

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline,
			datePublished,
			dateModified: datePublished,
			description,
			image: 'https://bootpackdigital.com/og-blog-introducing-book-a-meeting-time.jpg',
			mainEntityOfPage: {
				'@type': 'WebPage',
				'@id': articleUrl
			},
			author: {
				'@type': 'Organization',
				name: 'Bootpack Digital',
				url: 'https://bootpackdigital.com'
			},
			publisher: {
				'@type': 'Organization',
				name: 'Bootpack Digital',
				logo: {
					'@type': 'ImageObject',
					url: 'https://bootpackdigital.com/images/bootpack-horizontal.png'
				}
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Blog',
					item: 'https://bootpackdigital.com/blog'
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: headline,
					item: articleUrl
				}
			]
		}
	];
</script>

<Seo
	title="Introducing Book a Meeting Time | Bootpack Digital"
	description={description}
	canonical={canonical}
	ogType="article"
	ogImage="/og-blog-introducing-book-a-meeting-time.jpg"
	ogImageAlt="Bootpack Blog card: Introducing Book a Meeting Time, one booking link for your real calendar availability"
	jsonLd={jsonLd}
/>

<div class="px-4 mx-auto sm:px-6 lg:px-8">
	<Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: headline }]} className="mb-8" />
</div>

<article class="relative pt-4 pb-24">
	<div class="px-4 mx-auto mt-12 prose prose-lg text-gray-500 prose-blue">
		<h1 class="text-3xl sm:text-5xl">
			<span class="block text-base font-semibold tracking-wide uppercase text-blue-600">Blog</span>
			<span class="block">{headline}</span>
		</h1>
		<div class="text-gray-400">
			Published on <time datetime={datePublished}>{formatBlogPostDate(datePublished)}</time>
		</div>
		<enhanced:img
			src={homepage}
			alt="Book a Meeting Time homepage showing a 30-minute meeting booking preview"
			class="mt-8 w-full rounded-lg border border-gray-200 shadow-sm"
			width="1280"
			height="800"
			sizes="(min-width: 1024px) 720px, 100vw"
			fetchpriority="high"
		></enhanced:img>
		<p class="mt-8 text-xl leading-8 text-gray-500">
			Finding a thirty-minute slot with someone in another time zone should not take six emails.
			Book a Meeting Time gives you a clean booking link tied to your real calendars, so guests pick
			a time that works and the invitation lands on both calendars automatically.
		</p>
	</div>

	<div class="px-4 mx-auto mt-12 prose prose-lg text-gray-500 prose-blue">
		<p>
			Visit <a href="https://bookameetingtime.com/">bookameetingtime.com</a> or click through the
			<a href="https://bookameetingtime.com/demo">interactive demo booking page</a> without creating
			an account.
		</p>

		<h2>Why we built it</h2>
		<p>
			Most scheduling tools start simple and then grow into sales routing platforms with per-seat
			tiers, locked calendar connections, and cluttered booking pages. We wanted a focused tool for
			people who need to protect their calendars and book meetings without back-and-forth.
		</p>
		<p>
			With Book a Meeting Time, you set your working hours and buffers once, connect the calendars
			that hold your real schedule, and share a link. Guests see open slots in their own time zone
			and confirm in two steps.
		</p>

		<h2>A short booking flow for guests</h2>
		<p>
			Guests never have to create an account. They open your link, see what the call is about, pick
			a date and time in their local time zone (with a 12-hour or 24-hour toggle), and enter their
			name and email. They can also add extra guests or leave a note before confirming.
		</p>
		<p>
			You can make any link public for your website or email signature, or reserve a private link
			for one specific email address when you only want a single person to book.
		</p>
		<div class="grid gap-x-5 mx-auto mt-12 max-w-lg lg:grid-cols-2 lg:max-w-none">
			<figure>
				<enhanced:img
					class="w-full rounded-xl border border-gray-200 shadow-lg"
					src={demo}
					alt="Book a Meeting Time interactive demo showing date selection, time zone picker, and open slots"
					width="1280"
					height="800"
					sizes="(min-width: 1024px) 360px, (min-width: 640px) 512px, 100vw"
					loading="lazy"
				></enhanced:img>
				<figcaption>Guests pick a slot in their own time zone with no sign-in required.</figcaption>
			</figure>
			<figure>
				<enhanced:img
					class="w-full rounded-xl border border-gray-200 shadow-lg"
					src={demoConfirm}
					alt="Book a Meeting Time guest details step with name, email, add guests, and optional note"
					width="1280"
					height="800"
					sizes="(min-width: 1024px) 360px, (min-width: 640px) 512px, 100vw"
					loading="lazy"
				></enhanced:img>
				<figcaption>Confirming takes a name, an email address, and any optional notes.</figcaption>
			</figure>
		</div>

		<h2>Check many calendars, send from one</h2>
		<p>
			Real schedules rarely live in one place. You might keep client calls in Google Calendar, a
			project calendar in Microsoft Outlook, and family events in Apple Calendar. Book a Meeting
			Time lets you connect multiple Google, Microsoft Outlook, and Apple iCloud (via CalDAV)
			accounts, mark every calendar that should block availability, and choose the one calendar that
			sends and receives new invitations.
		</p>
		<p>
			Busy time stays private. Guests only see that a slot is unavailable, never what is on your
			calendar. Before-and-after buffers keep calls from stacking back to back.
		</p>
		<div class="grid gap-x-5 mx-auto mt-12 max-w-lg lg:grid-cols-2 lg:max-w-none">
			<figure>
				<enhanced:img
					class="w-full rounded-xl border border-gray-200 shadow-lg"
					src={howItWorks}
					alt="Book a Meeting Time how it works page showing availability checks and calendar invitations"
					width="1280"
					height="800"
					sizes="(min-width: 1024px) 360px, (min-width: 640px) 512px, 100vw"
					loading="lazy"
				></enhanced:img>
				<figcaption>
					Slots appear only when they fit your hours, buffers, and blocking calendars.
				</figcaption>
			</figure>
			<figure>
				<enhanced:img
					class="w-full rounded-xl border border-gray-200 shadow-lg"
					src={integrations}
					alt="Book a Meeting Time integrations page showing Google, Microsoft, and Apple conflict checks"
					width="1280"
					height="800"
					sizes="(min-width: 1024px) 360px, (min-width: 640px) 512px, 100vw"
					loading="lazy"
				></enhanced:img>
				<figcaption>
					Connect Google, Microsoft Outlook, and Apple calendars alongside Zoom, Meet, or Teams.
				</figcaption>
			</figure>
		</div>

		<h2>Video links without extra steps</h2>
		<p>
			Every booking can include a video link automatically. Connect Zoom to generate a unique room
			for each meeting across any calendar provider. If you send invitations from a connected Google
			calendar, turn on Google Meet with no extra setup. If you send from a Microsoft 365 work or
			school calendar, turn on Microsoft Teams the same way.
		</p>

		<h2>Fast on a phone</h2>
		<p>
			Many guests open a scheduling link on their phone while reading an email. The booking page
			stacks cleanly on small screens so they can switch time zones, pick a day, and confirm with
			one thumb.
		</p>
		<div class="mx-auto mt-12 max-w-xs">
			<figure>
				<enhanced:img
					class="w-full rounded-xl border border-gray-200 shadow-lg"
					src={mobileDemo}
					alt="Book a Meeting Time mobile booking page showing meeting details and time zone picker"
					width="390"
					height="844"
					sizes="(min-width: 640px) 320px, 100vw"
					loading="lazy"
				></enhanced:img>
				<figcaption>The guest booking page on mobile.</figcaption>
			</figure>
		</div>

		<h2>One plan with everything included</h2>
		<p>
			Book a Meeting Time has one plan: a 14-day free trial, then $5 a month or $50 a year, with
			unlimited public and private links and every calendar and video integration included. There
			are no per-calendar add-ons or feature gates.
		</p>
		<figure class="mt-12">
			<enhanced:img
				class="w-full rounded-xl border border-gray-200 shadow-lg"
				src={pricing}
				alt="Book a Meeting Time pricing page showing one Pro plan at $50 per year with a 14-day free trial"
				width="1280"
				height="980"
				sizes="(min-width: 1024px) 720px, 100vw"
				loading="lazy"
			></enhanced:img>
			<figcaption>One plan with unlimited links and all calendar integrations included.</figcaption>
		</figure>

		<h2>Try it yourself</h2>
		<p>
			Open the <a href="https://bookameetingtime.com/demo">demo booking page</a> to see what your
			guests experience, or start a 14-day free trial at
			<a href="https://bookameetingtime.com/">bookameetingtime.com</a>. We built Book a Meeting Time
			the same way we build client products in our
			<a href={resolve('services')}>web design and development</a> work: focused on one real job and
			kept fast from the start.
		</p>
	</div>
</article>

<div class="px-4 mx-auto mt-16 mb-12 max-w-prose sm:px-6 lg:px-8">
	<h2 class="text-2xl font-bold tracking-tight text-navy-900">Related posts</h2>
	<div class="mt-6 grid gap-6">
		<a
			href={resolve('blog/introducing-easy-customer-feedback')}
			class="block p-6 rounded-lg border border-blue-200 bg-white transition-colors hover:bg-blue-50"
		>
			<p class="text-xl font-semibold text-gray-900">Introducing EasyCustomerFeedback</p>
			<p class="mt-3 text-base text-gray-500">
				An embeddable feedback form, shared inbox, and direct integrations with Linear, GitHub
				Issues, and Basecamp.
			</p>
		</a>
		<a
			href={resolve('blog/introducing-whattodoinsaltlake')}
			class="block p-6 rounded-lg border border-blue-200 bg-white transition-colors hover:bg-blue-50"
		>
			<p class="text-xl font-semibold text-gray-900">Introducing What To Do In Salt Lake</p>
			<p class="mt-3 text-base text-gray-500">
				A two-week agenda of concerts, markets, shows, and meetups around Salt Lake, kept in
				start-time order.
			</p>
		</a>
	</div>
</div>

<ContactBanner
	textLine1="Need a focused web app built for your team?"
	textLine2="Tell us what you want to ship."
	buttonText="Start a conversation"
	bgColor="bg-gray-50"
/>
