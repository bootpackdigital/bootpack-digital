import WasatchFabrication from '../../images/work/wasatch-fabrication.jpg?w=320;480;640;800;960;1200;1440&enhanced';
import HereKidsWin from '../../images/work/here-kids-win.jpg?w=320;480;640;800;960;1200&enhanced';
import WasatchCovers from '../../images/work/wasatch-covers.jpg?w=320;480;640;800;960;1200&enhanced';
import WhatToDoInSaltLake from '../../images/work/what-to-do-in-salt-lake.jpg?w=320;480;640;800;960;1200&enhanced';
import WtdslIosDiscover from '../../images/whattodoinsaltlake-screenshots/ios-discover.png?enhanced';
import WtdslAndroidDiscover from '../../images/whattodoinsaltlake-screenshots/android-discover.png?enhanced';
import WtdslAndroidEventDetail from '../../images/whattodoinsaltlake-screenshots/android-event-detail.png?enhanced';
import WtdslTonight from '../../images/whattodoinsaltlake-screenshots/tonight.png?enhanced';
import WtdslThisWeekend from '../../images/whattodoinsaltlake-screenshots/this-weekend.png?enhanced';
import AdminDashboard from '../../images/case-study/wasatch-fabrication/admin-dashboard.jpg?enhanced';
import AdminQuote from '../../images/case-study/wasatch-fabrication/admin-quote.jpg?enhanced';
import DashboardHome from '../../images/case-study/wasatch-fabrication/dashboard-home.jpg?enhanced';
import DashboardInvoices from '../../images/case-study/wasatch-fabrication/dashboard-invoices.jpg?enhanced';
import DashboardPayInvoice from '../../images/case-study/wasatch-fabrication/dashboard-pay-invoice.jpg?enhanced';
import DashboardProfile from '../../images/case-study/wasatch-fabrication/dashboard-profile.jpg?enhanced';
import DashboardQuotes from '../../images/case-study/wasatch-fabrication/dashboard-quotes.jpg?enhanced';
import MarketingHome from '../../images/case-study/wasatch-fabrication/marketing-home.jpg?enhanced';
import MarketingService from '../../images/case-study/wasatch-fabrication/marketing-service.jpg?enhanced';

import EnergySafeKidsHome from '../../images/case-study/energysafekids/general-home.jpg?w=320;480;640;800;960;1200&enhanced';
import EnergySafeKidsAbout from '../../images/case-study/energysafekids/general-about.jpg?enhanced';
import EnergySafeKidsTeachers from '../../images/case-study/energysafekids/general-teachers.jpg?enhanced';
import RockyMountainPowerHome from '../../images/case-study/energysafekids/rmp-home.jpg?enhanced';
import RockyMountainPowerAbout from '../../images/case-study/energysafekids/rmp-about.jpg?enhanced';
import EnergySafeLeadersHome from '../../images/case-study/energysafekids/esl-home.jpg?enhanced';
import EnergySafeLeadersStudentResources from '../../images/case-study/energysafekids/esl-student-resources.jpg?enhanced';
import type { Picture } from 'vite-imagetools';
import type { ServiceSlug } from './services.js';

export interface CaseStudy {
	slug: string;
	title: string;
	seoTitle?: string;
	description: string;
	seoDescription?: string;
	image: Picture;
	link: string;
	appStore?: string;
	playStore?: string;
	metrics?: {
		value: string;
		label: string;
	}[];
	serviceSlugs?: ServiceSlug[];
	features: {
		title: string;
		description: string;
		icon?: string;
	}[];
	htmlContent?: string;
	sections?: {
		title: string;
		content: string[]; // Array of paragraphs
		image?: Picture;
		imageNarrow?: boolean;
		images?: Picture[];
		imageAlt?: string;
	}[];
	testimonial?: {
		quote: string;
		author: string;
		company?: string;
	};
	relatedBlogPost?: {
		href: string;
		title: string;
		description: string;
	};
}

export const caseStudies: CaseStudy[] = [
	{
		slug: 'energy-safe-kids',
		title: 'Energy Safe Kids',
		description:
			'We built one platform that lets the National Energy Foundation manage more than 30 educational sites for utility partners without maintaining each site separately.',
		image: EnergySafeKidsHome,
		link: 'https://energysafekids.org',
		metrics: [
			{ value: '30+', label: 'Utility partner sites' },
			{ value: '4 wks → 1 hr', label: 'New partner launch time' },
			{ value: '1', label: 'Shared CMS platform' }
		],
		serviceSlugs: ['product-design', 'web-development', 'custom-software'],
		features: [
			{
				title: 'One platform, more than 30 sites',
				description:
					'Every partner site runs on the same system. NEF can publish an update across the network or send it only to selected regions.',
				icon: 'lightning' // Using lightning as a metaphor for power/energy
			},
			{
				title: 'A distinct brand for every partner',
				description:
					'Each utility partner has its own colors, logo, and regional content. NEF can launch a new branded site without rebuilding the platform.',
				icon: 'users'
			}
		],
		sections: [
			{
				title: 'Publish once, update many sites',
				content: [
					'The National Energy Foundation (NEF) works with utility companies across the country to teach children about energy safety. Each partner needed its own site, which left NEF maintaining duplicate content and repeating the same updates.',
					'We built a central content management system for safety resources, lesson plans, and games. NEF can publish an item to every partner site or select specific regions, replacing hours of copying and pasting with one update.'
				],
				images: [EnergySafeKidsAbout, EnergySafeKidsTeachers]
			},
			{
				title: 'One system, distinct partner brands',
				content: [
					"A shared platform does not require a shared look. Rocky Mountain Power visitors see that utility's logo, colors, and local information. Pacific Power visitors see its brand and content, all from the same system.",
					'A new utility partner once required about four weeks of development. Now NEF can upload a logo, choose the brand colors, and launch the site in about an hour. The organization has used that process to onboard 30 partners.'
				],
				images: [RockyMountainPowerHome, RockyMountainPowerAbout]
			},
			{
				title: 'Reaching high school students',
				content: [
					'NEF also wanted to reach high school students. We built Energy Safe Leaders on the existing platform instead of creating and maintaining another system.',
					'The program has its own age-appropriate content and visual design, while sharing the same content management system and infrastructure as Energy Safe Kids. NEF can serve both audiences without duplicating the work behind the sites.'
				],
				images: [EnergySafeLeadersHome, EnergySafeLeadersStudentResources]
			}
		]
	},
	{
		slug: 'wasatch-fabrication',
		title: 'Wasatch Fabrication',
		description:
			"In under six weeks, we turned Wasatch Fabrication's idea into a custom platform for quotes, invoices, payments, job updates, and customer communication.",
		image: WasatchFabrication,
		link: 'https://wasatchfabrication.com',
		metrics: [
			{ value: '< 6 weeks', label: 'From idea to launch' },
			{ value: '1 portal', label: 'Quotes, jobs & Stripe billing' },
			{ value: 'Daily', label: 'Iteration & shipping cadence' }
		],
		serviceSlugs: ['product-design', 'web-development', 'custom-software'],
		features: [
			{
				title: 'Launched in under six weeks',
				description:
					'We designed and shipped the database, API, marketing site, admin portal, customer dashboard, and payment flow in under six weeks.',
				icon: 'lightning'
			},
			{
				title: 'One workflow for staff and customers',
				description:
					'Staff manage quotes, invoices, and payments while customers request quotes, track jobs, share files, and pay online.',
				icon: 'users'
			}
		],
		sections: [
			{
				title: 'From first conversation to launch in under six weeks',
				content: [
					'Wasatch Fabrication had orders coming in but no central system to manage them. The team needed software quickly, so we focused on the essential workflow, shipped updates daily, and used their feedback to decide what to build next.',
					'In under six weeks, we delivered the database, API, marketing site, admin portal, customer dashboard, and payment flow. Daily feedback kept the scope grounded in the work Wasatch Fabrication was already doing.'
				],
				images: [MarketingHome, MarketingService]
			},
			{
				title: 'A clear view for every customer',
				content: [
					'Before the portal, quote requests, status updates, files, and invoices all moved through email. Details were easy to lose. We built a customer dashboard where clients can request quotes, upload files, and follow each job from start to finish.',
					"Customers can check an order's status, review past work, and pay invoices through Stripe. They no longer need to email the team whenever they want an update."
				],
				images: [
					DashboardHome,
					DashboardQuotes,
					DashboardInvoices,
					DashboardPayInvoice,
					DashboardProfile
				]
			},
			{
				title: 'An admin portal built around the real workflow',
				content: [
					"We shaped the admin portal around Wasatch Fabrication's workflow. The team reviews each quote request, adds line-item pricing, sends the invoice, and starts production after payment.",
					'Staff can generate invoices, collect payments through Stripe, and keep messages and files attached to the right job. The full record stays in one place instead of being split across inboxes.'
				],
				images: [AdminDashboard, AdminQuote]
			}
		],
		testimonial: {
			quote:
				"We gave Bootpack an idea and a loose outline, and they turned it into a site ready to take orders in no time! We've already seen a big uptick in customers sending in quote requests.",
			author: 'Alvin',
			company: 'Wasatch Fabrication'
		},
		relatedBlogPost: {
			href: '/blog/ai-product-iteration',
			title: 'Rapid product iteration with AI',
			description:
				'How we build working prototypes in isolated sandboxes so clients can test an idea and learn from it before committing to a full build.'
		}
	},
	{
		slug: 'here-kids-win',
		title: "Primary Children's Hospital — Here Kids Win",
		seoTitle: "Here Kids Win — Primary Children's | Bootpack Digital",
		description:
			"An interactive campaign website built with Faktory to showcase Primary Children's Hospital patient stories, seen by hundreds of thousands.",
		image: HereKidsWin,
		link: 'https://herekidswin.com/',
		serviceSlugs: ['web-development'],
		features: [
			{
				title: 'Interactive patient story showcase',
				description:
					'Built to showcase patient stories submitted for the "Here Kids Win" campaign in an engaging interactive experience.',
				icon: 'users'
			},
			{
				title: 'Built with Faktory for a wide audience',
				description:
					'Partnered with the design team at Faktory to deliver a campaign website seen by hundreds of thousands of visitors.',
				icon: 'lightning'
			}
		],
		sections: [
			{
				title: 'Bringing patient stories to the web',
				content: [
					'Primary Children\'s Hospital launched a campaign called "Here Kids Win" and wanted an interactive website to showcase the patient stories submitted as part of it.',
					'We worked alongside the design team at Faktory to build the interactive experience from their designs, turning the campaign concept into a live site built for real visitors.'
				]
			},
			{
				title: 'Seen by hundreds of thousands',
				content: [
					"The finished website gave Primary Children's Hospital a dedicated home for submitted patient stories throughout the campaign.",
					'Hundreds of thousands of people visited the site to read and explore the stories shared by patients and families.'
				]
			}
		]
	},
	{
		slug: 'wasatch-covers',
		title: 'Wasatch Covers',
		description:
			'We rebuilt Wasatch Covers from a slow WordPress site onto a modern web stack so pages load fast and conversion rates dramatically improved.',
		image: WasatchCovers,
		link: 'https://wasatchcovers.com/',
		serviceSlugs: ['web-development'],
		features: [
			{
				title: 'Rebuilt off WordPress',
				description:
					'Replaced a sluggish WordPress site with modern web technologies so pages load in a snap.',
				icon: 'lightning'
			},
			{
				title: 'Higher conversion rates',
				description:
					'Conversion rates went dramatically up once customers stopped waiting seconds for a single page to load.',
				icon: 'users'
			}
		],
		sections: [
			{
				title: 'Moving on from a slow WordPress site',
				content: [
					"Wasatch Covers was tired of their WordPress site's performance. Customers were waiting seconds just for a single page to load.",
					'We rebuilt the site using modern web technologies so pages load in a snap instead of making visitors wait.'
				]
			},
			{
				title: 'Faster page loads, better conversions',
				content: [
					"Once customers weren't waiting seconds for every page to load, the difference showed up right away in how the site performed for the business.",
					'Conversion rates went dramatically up on the rebuilt site.'
				]
			}
		]
	},
	{
		slug: 'what-to-do-in-salt-lake',
		title: 'What To Do In Salt Lake',
		seoTitle: 'What To Do In Salt Lake App | Bootpack Digital',
		description:
			'A mobile-first Salt Lake City events app shipped on iOS, Android, and the web, combining automated venue calendar feeds with human curation.',
		image: WhatToDoInSaltLake,
		link: 'https://whattodoinsaltlake.com/',
		appStore: 'https://apps.apple.com/app/what-to-do-in-salt-lake/id6835025601',
		playStore:
			'https://play.google.com/store/apps/details?id=com.bootpackdigital.whattodoinsaltlake',
		metrics: [
			{ value: 'iOS, Android & Web', label: 'Shipped across 3 platforms' },
			{ value: '1,500+', label: 'Upcoming event listings' },
			{ value: '~20 feeds', label: 'Automated venue calendars' }
		],
		serviceSlugs: ['mobile-apps', 'product-design', 'web-development'],
		features: [
			{
				title: 'Native SwiftUI (iOS) & Jetpack Compose (Android)',
				description:
					'Built natively for both iPhone/iPad and Android phones/tablets, complete with Home Screen widgets and push notifications, backed by one shared mobile API.',
				icon: 'lightning'
			},
			{
				title: 'Automated ingestion plus human curation',
				description:
					'Pulls listings from around twenty Salt Lake venue and promoter calendars, backed by human review, group plans, saved lists, and shared calendar feeds.',
				icon: 'users'
			}
		],
		sections: [
			{
				title: 'Native iOS and Android apps backed by one shared API',
				content: [
					'Salt Lake has plenty going on, but shows live on venue websites, markets live on Instagram, and half the good stuff turns up in a group text the day after it happened. We built What To Do In Salt Lake to put the next two weeks of concerts, markets, shows, and meetups on one calendar in start-time order.',
					'Because most visits happen in line for coffee or on the couch on a weeknight, we built native SwiftUI (iOS) and Kotlin/Jetpack Compose (Android) apps alongside the web app, complete with WidgetKit and Jetpack Glance Home Screen widgets. Both apps talk to one shared /api/mobile/v1 backend that mirrors the website, keeping permissions, validation, and data in sync.'
				],
				images: [WtdslIosDiscover, WtdslAndroidDiscover]
			},
			{
				title: 'Tonight, tomorrow, and this weekend at a glance',
				content: [
					'Most people open the app with one of three questions in mind, so each one has its own dedicated view. Tonight shows only what you can still get to, automatically dropping events that have already wrapped up. Tomorrow gives a quick look ahead, and This Weekend groups Friday through Sunday by day.',
					'For planning further out, the full calendar holds more than 1,500 upcoming listings with search by title, venue, or description, category and date filters, list/agenda/calendar views, and dedicated pages for venues and organizers.'
				],
				images: [WtdslTonight, WtdslThisWeekend]
			},
			{
				title: 'Automated calendar feeds, group plans, and saved lists',
				content: [
					'To keep the calendar complete without constant manual entry, we pull listings automatically from around twenty Salt Lake venue and promoter calendars, including The Urban Lounge, The State Room, Red Butte Garden, Brighton, Hogle Zoo, and the Salt Lake arts calendar. People handle the rest: reviewing listings, fixing times and venues, and approving community submissions.',
					'Event pages include add-to-calendar, share, save, and group planning actions. Signed-in users can plan outings with friends, group favorites into named lists, share lists, and subscribe to a live calendar feed.'
				],
				image: WtdslAndroidEventDetail,
				imageNarrow: true,
				imageAlt:
					'What To Do In Salt Lake Android event detail screen with Plan with friends action'
			}
		],
		relatedBlogPost: {
			href: '/blog/introducing-whattodoinsaltlake',
			title: 'Introducing What To Do In Salt Lake',
			description:
				'How we designed and built a two-week agenda of concerts, markets, shows, and meetups around Salt Lake to answer one question fast.'
		}
	}
];
