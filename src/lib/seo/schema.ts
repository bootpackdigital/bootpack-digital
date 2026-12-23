export const SITE_URL = 'https://bootpackdigital.com';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PUBLISHER_LOGO_URL = `${SITE_URL}/bpd-color-horizontal.png`;

const DEFAULT_BLOG_AUTHOR = {
	'@type': 'Person',
	'@id': `${SITE_URL}/about#michael-bonner`,
	name: 'Michael Bonner',
	url: `${SITE_URL}/about`
} as const;

const PUBLISHER = {
	'@type': 'Organization',
	'@id': ORGANIZATION_ID,
	name: 'Bootpack Digital',
	url: SITE_URL,
	logo: {
		'@type': 'ImageObject',
		url: PUBLISHER_LOGO_URL
	}
} as const;

function toAbsoluteUrl(pathOrUrl: string): string {
	if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
		return pathOrUrl;
	}
	return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export interface BlogPostingJsonLdOptions {
	slug: string;
	headline: string;
	description: string;
	datePublished: string;
	dateModified?: string;
	image?: string;
}

export function buildBlogPostingJsonLd(
	options: BlogPostingJsonLdOptions
): Record<string, unknown>[] {
	const articleUrl = `${SITE_URL}/blog/${options.slug}`;
	const imageUrl = toAbsoluteUrl(options.image ?? `/og-blog-${options.slug}.jpg`);

	return [
		{
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline: options.headline,
			datePublished: options.datePublished,
			dateModified: options.dateModified ?? options.datePublished,
			description: options.description,
			image: imageUrl,
			mainEntityOfPage: {
				'@type': 'WebPage',
				'@id': articleUrl
			},
			author: { ...DEFAULT_BLOG_AUTHOR },
			publisher: {
				...PUBLISHER,
				logo: { ...PUBLISHER.logo }
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Home',
					item: `${SITE_URL}/`
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: 'Blog',
					item: `${SITE_URL}/blog`
				},
				{
					'@type': 'ListItem',
					position: 3,
					name: options.headline,
					item: articleUrl
				}
			]
		}
	];
}

export interface CaseStudyJsonLdOptions {
	slug: string;
	title: string;
	description: string;
	image?: string;
}

export function buildCaseStudyJsonLd(options: CaseStudyJsonLdOptions): Record<string, unknown>[] {
	const articleUrl = `${SITE_URL}/case-studies/${options.slug}`;
	const imageUrl = toAbsoluteUrl(options.image ?? `/og-case-study-${options.slug}.jpg`);

	return [
		{
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: options.title,
			description: options.description,
			image: imageUrl,
			mainEntityOfPage: {
				'@type': 'WebPage',
				'@id': articleUrl
			},
			author: {
				'@type': 'Organization',
				'@id': ORGANIZATION_ID,
				name: 'Bootpack Digital',
				url: SITE_URL
			},
			publisher: {
				...PUBLISHER,
				logo: { ...PUBLISHER.logo }
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Home',
					item: `${SITE_URL}/`
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: 'Case Studies',
					item: `${SITE_URL}/case-studies`
				},
				{
					'@type': 'ListItem',
					position: 3,
					name: options.title,
					item: articleUrl
				}
			]
		}
	];
}

export interface FaqItem {
	question: string;
	answer: string;
}

export function buildFaqPageJsonLd(faqs: ReadonlyArray<FaqItem>): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer
			}
		}))
	};
}

export function buildWebSiteJsonLd(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		url: `${SITE_URL}/`,
		name: 'Bootpack Digital',
		publisher: { '@id': ORGANIZATION_ID }
	};
}
