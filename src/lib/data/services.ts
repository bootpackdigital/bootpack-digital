export type ServiceSlug =
	| 'product-design'
	| 'web-development'
	| 'custom-software'
	| 'mobile-apps'
	| 'seo';

export type ServiceExample = {
	title: string;
	eyebrow: string;
	description: string;
	links: { label: string; href: string; srContext?: string }[];
};

export type Service = {
	id: string;
	slug: ServiceSlug;
	eyebrow: string;
	title: string;
	shortTitle: string;
	inlineLabel?: string;
	seoTitle: string;
	seoDescription: string;
	heroHeadline: string;
	summary: string;
	shortSummary: string;
	deliverables: string[];
	idealFor: string[];
	tags: string[];
	faqs: { question: string; answer: string }[];
	relatedCaseStudySlugs: string[];
	shippedExamples?: ServiceExample[];
	path: string;
};

export const services: Service[] = [
	{
		id: 'design',
		slug: 'product-design',
		eyebrow: 'Design',
		title: 'Product and interface design',
		shortTitle: 'Design',
		seoTitle: 'Product & UI Design Studio in Utah | Bootpack Digital',
		seoDescription:
			'Product and interface design in Salt Lake City, Utah. User flows, clickable prototypes, design systems, and WCAG 2.2 AA interfaces built for real teams.',
		heroHeadline: 'Product and interface design that developers can actually build',
		summary:
			"Design that earns its keep. We map what your customers are trying to do, sketch the screens that get them there, and hand off a system your developers can build without guessing. If you already have a brand, we work inside it. If you don't, we'll help you land on one.",
		shortSummary:
			'User flows, prototypes, and interfaces your developers can build without guessing.',
		deliverables: [
			'Discovery workshops and user flows',
			'Wireframes and clickable prototypes',
			'High fidelity UI for web and mobile',
			'Reusable design systems and component libraries',
			'Accessibility review against WCAG 2.2 AA'
		],
		idealFor: [
			'Teams preparing to build a new web app, mobile app, or customer portal who want to validate the workflow before writing code',
			'Growing businesses whose current site or product feels pieced together and needs a coherent design system',
			'Engineering teams that want clear Figma specs, edge states, and accessible components instead of static mockups'
		],
		tags: ['Figma', 'Design systems', 'Prototyping', 'Accessibility'],
		faqs: [
			{
				question: 'Can you design our product even if our own team builds it?',
				answer:
					'Yes. We regularly partner with internal engineering teams and hand over organized Figma files, component libraries, and interactive prototypes with clear states and responsive rules.'
			},
			{
				question: 'How do you handle accessibility in design?',
				answer:
					'We target WCAG 2.2 AA from the first wireframe: color contrast, readable type scales, keyboard focus states, form labels, and clear visual hierarchy are built into the system rather than patched on after launch.'
			},
			{
				question: 'What if we already have brand guidelines?',
				answer:
					"We work inside your existing brand and extend it into digital patterns that hold up across screens. If you're starting from scratch, we'll establish a practical visual direction alongside the interface."
			}
		],
		relatedCaseStudySlugs: ['energy-safe-kids', 'wasatch-fabrication'],
		path: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
	},
	{
		id: 'web-development',
		slug: 'web-development',
		eyebrow: 'Web',
		title: 'Web design and development',
		shortTitle: 'Web development',
		seoTitle: 'Web Design & Development in Utah | Bootpack Digital',
		seoDescription:
			'Fast, accessible web design and development in Salt Lake City, Utah. Marketing sites, CMS builds, and modern web platforms engineered to convert.',
		heroHeadline: 'Fast, accessible websites built to pull their weight',
		summary:
			'Marketing sites, ecommerce, and multi-site web platforms. We build fast, accessible sites on modern frameworks, wire them into the tools your team already uses, and hand you a CMS your marketing people can actually run without calling a developer every week.',
		shortSummary: 'Fast marketing sites, CMS platforms, and modern rebuilds engineered to convert.',
		deliverables: [
			'Marketing websites and campaign landing pages',
			'WordPress-to-modern-stack performance rebuilds',
			'Headless CMS setup and content modeling',
			'API integrations, forms, and analytics wiring',
			'Hosting, CI/CD, and ongoing maintenance'
		],
		idealFor: [
			'Businesses stuck on a slow WordPress or legacy site that is costing them leads and search rankings',
			'Marketing teams that need a clean, flexible CMS they can update themselves without breaking layouts',
			'Organizations launching high-visibility campaigns or managing multiple branded websites from one platform'
		],
		tags: ['SvelteKit', 'Next.js', 'TypeScript', 'Tailwind CSS', 'CMS'],
		faqs: [
			{
				question: 'Why move off WordPress or a template builder?',
				answer:
					'Slow page loads, fragile plugins, and clunky editing workflows quietly drag down conversion rates. Modern frameworks deliver near-instant page loads, stronger security, and a cleaner editing experience tailored to your content.'
			},
			{
				question: 'Will our team be able to edit content without a developer?',
				answer:
					'Yes. We model your pages and repeatable content in a CMS that fits your workflow so your team can publish updates, landing pages, and media without touching code.'
			},
			{
				question: 'Do you handle hosting and updates after launch?',
				answer:
					'We do. We set up reliable hosting, automated deploys, monitoring, and ongoing support so your site stays fast and dependable long after launch day.'
			}
		],
		relatedCaseStudySlugs: ['wasatch-covers', 'here-kids-win'],
		path: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
	},
	{
		id: 'custom-software',
		slug: 'custom-software',
		eyebrow: 'Software',
		title: 'Custom web applications & internal tools',
		shortTitle: 'Custom software',
		seoTitle: 'Custom Software Development in Utah | Bootpack Digital',
		seoDescription:
			'Custom web applications and internal tools built in Salt Lake City, Utah. Replace spreadsheets and inboxes with client portals, Stripe billing, and APIs.',
		heroHeadline: 'Custom web applications built around how your team actually works',
		summary:
			'When off-the-shelf software forces your team into workarounds, spreadsheets, and endless email threads, we build the exact tool you need. From customer portals and quoting workflows to Stripe billing and third-party API integrations, we ship dependable software in short, visible cycles.',
		shortSummary:
			'Client portals, internal tools, Stripe billing, and API workflows that replace spreadsheets.',
		deliverables: [
			'Customer portals, quoting tools, and admin dashboards',
			'Database architecture, APIs, and role-based permissions',
			'Stripe billing, invoicing, and payment workflows',
			'Third-party integrations and legacy data migrations',
			'Automated testing, deployment, and long-term support'
		],
		idealFor: [
			'Operations teams running quotes, jobs, invoices, or client files out of spreadsheets and shared inboxes',
			'Service businesses that want a branded portal where customers can submit requests, track status, and pay online',
			'Founders turning a proven internal workflow or industry idea into a focused SaaS product'
		],
		tags: ['TypeScript', 'Postgres', 'Stripe', 'APIs', 'Portals'],
		faqs: [
			{
				question: 'How fast can we get a first working version in front of our team?',
				answer:
					'We focus on the core workflow first and ship working software to a staging link early, often within the first couple of weeks, so your team can click through real screens and steer priorities based on actual use.'
			},
			{
				question: 'How do we know whether to build custom software or buy off-the-shelf?',
				answer:
					"We'll tell you straight. If an existing tool solves 90% of your problem cleanly, we'll recommend it. Custom software makes sense when your workflow is your competitive edge or when duct-taping three tools together is costing hours every week."
			},
			{
				question: 'Do we own the code and data?',
				answer:
					'Yes. Everything we build for you lives in your repositories and infrastructure, written in standard TypeScript and SQL that any experienced developer can pick up.'
			}
		],
		relatedCaseStudySlugs: ['wasatch-fabrication', 'energy-safe-kids'],
		path: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
	},
	{
		id: 'mobile-apps',
		slug: 'mobile-apps',
		eyebrow: 'Mobile',
		title: 'Mobile app design and development',
		shortTitle: 'Mobile apps',
		seoTitle: 'Mobile App Development in Utah | Bootpack Digital',
		seoDescription:
			'Native iOS (Swift) and Android (Kotlin) app development in Salt Lake City, Utah, plus React Native when it fits. App Store and Google Play launch included.',
		heroHeadline: 'Native iOS and Android apps built in Swift and Kotlin',
		summary:
			'We build native iOS apps in Swift and Android apps in Kotlin, backed by a shared API so both platforms stay in sync. When a cross-platform React Native build is the better fit, we do that too. Either way, we design for the phone first and walk the release through App Store and Google Play review with you.',
		shortSummary:
			'Native Swift and Kotlin apps (plus React Native when it fits), shipped to both stores.',
		deliverables: [
			'Native iOS (Swift / SwiftUI) and Android (Kotlin / Jetpack Compose) apps',
			'Cross-platform React Native apps when a shared codebase is the right fit',
			'Shared backend APIs, offline support, push notifications, and deep links',
			'Platform features like Home Screen widgets, camera, location, and biometrics',
			'App Store and Google Play submission, review, and ongoing OS updates'
		],
		idealFor: [
			'Teams launching a consumer or companion app that needs true native performance and platform polish on iOS and Android',
			'Businesses with field teams or customers who need fast mobile access, push notifications, widgets, or offline capability',
			'Product owners who want one partner to handle UX, the shared API backend, and App Store / Google Play approval'
		],
		tags: ['Swift', 'Kotlin', 'React Native', 'App Store', 'Google Play'],
		faqs: [
			{
				question: 'Do you build native Swift and Kotlin apps, or React Native?',
				answer:
					'Our default is native: Swift and SwiftUI for iOS, and Kotlin and Jetpack Compose for Android, both backed by one shared API. That is how we built What To Do In Salt Lake, Festival Things, and the NEF PAS app. We still use React Native when a single shared codebase is the better fit for a project.'
			},
			{
				question: 'Do we need separate iOS and Android teams?',
				answer:
					'No. One team handles design, iOS, Android, and the shared backend API together, keeping timelines predictable and avoiding the cost and handoff overhead of hiring two separate agencies.'
			},
			{
				question: 'Do you handle App Store and Google Play submissions?',
				answer:
					'Yes. We set up your developer accounts, signing certificates, store metadata, screenshots, and review responses, and we stay on top of Apple and Google policy updates after launch.'
			},
			{
				question: 'Can you also build the web dashboard and backend API?',
				answer:
					'Yes. Most mobile apps need an admin panel, database, and API behind them. We build the full stack together so the mobile app and backend stay in sync.'
			}
		],
		relatedCaseStudySlugs: ['what-to-do-in-salt-lake'],
		shippedExamples: [
			{
				title: 'NEF PAS',
				eyebrow: 'Swift · Kotlin',
				description:
					'A native iOS and Android app for National Energy Foundation educators to manage school presentations, schedules, teacher documentation, and reconciliation forms, with offline sync.',
				links: [
					{
						label: 'App Store',
						href: 'https://apps.apple.com/us/app/nef-pas/id6830773384',
						srContext: 'listing for NEF PAS'
					},
					{
						label: 'Google Play',
						href: 'https://play.google.com/store/apps/details?id=org.nef1.pas',
						srContext: 'listing for NEF PAS'
					}
				]
			},
			{
				title: 'Festival Things',
				eyebrow: 'Swift · Kotlin',
				description:
					'A music festival planning app built natively in Swift and Kotlin so friend groups can compare artist picks, spot overlapping sets, and coordinate festival weekends together.',
				links: [
					{
						label: 'App Store',
						href: 'https://apps.apple.com/app/festival-things/id6818937353',
						srContext: 'listing for Festival Things'
					},
					{
						label: 'Visit Festival Things',
						href: 'https://festival-things.com/'
					}
				]
			}
		],
		path: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'
	},
	{
		id: 'seo',
		slug: 'seo',
		eyebrow: 'Search',
		title: 'SEO, AEO, and GEO',
		shortTitle: 'SEO, AEO & GEO',
		inlineLabel: 'SEO, AEO, and GEO',
		seoTitle: 'Technical SEO, AEO & GEO Services in Utah | Bootpack Digital',
		seoDescription:
			'Technical SEO, AEO, and GEO services in Salt Lake City, Utah. Clean HTML, Schema.org data, fast pages, and local SEO for search engines and AI answers.',
		heroHeadline: 'Technical SEO, AEO, and GEO built in from day one',
		summary:
			'We build search and AI visibility into the code from the start. That covers technical SEO, Answer Engine Optimization, and Generative Engine Optimization, or AEO and GEO. Every site we ship has semantic HTML, fast page loads, clear URLs, and Schema.org structured data so Google Search, AI Overviews, ChatGPT, Claude, and Perplexity can read and cite your pages. When an existing site needs help, we audit it, fix crawl and markup issues, and track what changes in traffic and leads.',
		shortSummary:
			'Technical SEO, AEO, and GEO built into the markup so search engines and AI tools find and cite you.',
		deliverables: [
			'Technical SEO audits and codebase fixes',
			'AEO and GEO work for AI Overviews, ChatGPT, Claude, and Perplexity',
			'Core Web Vitals and page speed optimization',
			'Schema.org structured data, entity markup, and FAQ schema',
			'Answer-ready page structure, internal linking, and crawler access',
			'Local SEO, Google Business Profile, and analytics setup'
		],
		idealFor: [
			'Businesses with a strong offering whose site does not show up in Google search or AI answers',
			'Teams planning a redesign or domain migration who want to protect existing rankings',
			'Site owners dealing with slow Core Web Vitals, crawl errors, or service pages that fail to answer buyer questions'
		],
		tags: ['Technical SEO', 'AEO', 'GEO', 'Core Web Vitals', 'Schema.org', 'Local SEO'],
		faqs: [
			{
				question: 'What are AEO and GEO, and how do they relate to SEO?',
				answer:
					'AEO stands for Answer Engine Optimization and GEO stands for Generative Engine Optimization. Both focus on getting your business cited in direct answers from AI Overviews, ChatGPT, Claude, and Perplexity. They rely on the same technical base as good SEO: clean server-rendered HTML, clear answers on your key pages, accurate Schema.org markup, and consistent business details across the web.'
			},
			{
				question: 'How is technical SEO different from buying blog posts?',
				answer:
					'Content cannot rank or get cited on a slow, poorly structured site. We fix the underlying engineering first, including page speed, semantic HTML, internal linking, canonicals, sitemaps, and Schema.org markup, so search engines, AI crawlers, and visitors all get a fast, clear page.'
			},
			{
				question: 'Can you audit and fix our existing website without a full rebuild?',
				answer:
					'Yes. We measure what is holding your site back, prioritize the highest-impact fixes, and implement them directly in your codebase when possible.'
			},
			{
				question: 'How do you measure whether SEO, AEO, and GEO work is paying off?',
				answer:
					'We track business outcomes alongside search metrics. That includes Search Console impressions and clicks for commercial keywords, Core Web Vitals scores, citations and referral traffic from AI tools, and inquiries from organic pages.'
			}
		],
		relatedCaseStudySlugs: [],
		path: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
	}
];
