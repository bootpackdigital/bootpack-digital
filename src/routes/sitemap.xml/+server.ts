import { caseStudies } from '#lib/data/case-studies.js';
import { blogPosts } from '#lib/data/blog-posts.js';

const buildDate = new Date().toISOString().split('T')[0];

const routes = [
	{
		route: '/',
		priority: 1,
		lastmod: buildDate
	},
	{
		route: '/about',
		priority: 0.5,
		lastmod: buildDate
	},
	{
		route: '/contact',
		priority: 0.5,
		lastmod: buildDate
	},
	{
		route: '/open-source',
		priority: 0.5,
		lastmod: buildDate
	},
	{
		route: '/services',
		priority: 0.8,
		lastmod: buildDate
	},
	{
		route: '/work',
		priority: 0.5,
		lastmod: buildDate
	},
	{
		route: '/bootpack-for-good',
		priority: 0.7,
		lastmod: buildDate
	},
	{
		route: '/blog',
		priority: 0.7,
		lastmod: blogPosts[0].publishedAt
	},
	...blogPosts.map((post) => ({
		route: `/blog/${post.slug}`,
		priority: 0.7,
		lastmod: post.publishedAt
	})),
	{
		route: '/case-studies',
		priority: 0.7,
		lastmod: buildDate
	},
	...caseStudies.map((study) => ({
		route: `/case-studies/${study.slug}`,
		priority: 0.7,
		lastmod: buildDate
	}))
];

export async function GET() {
	const website = `https://bootpackdigital.com`;
	const headers = {
		'Cache-Control': 'max-age=0, s-maxage=3600',
		'Content-Type': 'application/xml'
	};
	return new Response(
		`<?xml version="1.0" encoding="UTF-8" ?>
      <urlset
        xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
      >
        ${routes
					.map(
						(route) => `
            <url>
                <loc>${website}${route.route}</loc>
                <lastmod>${route.lastmod}</lastmod>
                <changefreq>weekly</changefreq>
                <priority>${route.priority}</priority>
            </url>
        `
					)
					.join('')}
      </urlset>`,
		{ headers: headers }
	);
}
