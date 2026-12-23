import { existsSync } from 'node:fs';
import { resolve as resolvePath } from 'node:path';
import { error } from '@sveltejs/kit';
import { caseStudies } from '#lib/data/case-studies.js';
import { services } from '#lib/data/services.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => {
	return caseStudies.map((study) => ({ slug: study.slug }));
};

export const load: PageServerLoad = async ({ params }) => {
	const caseStudy = caseStudies.find((study) => study.slug === params.slug);

	if (!caseStudy) {
		throw error(404, 'Case study not found');
	}

	const customOgFilename = `og-case-study-${caseStudy.slug}.jpg`;
	const ogImage = existsSync(resolvePath('static', customOgFilename))
		? `/${customOgFilename}`
		: '/og-case-studies.jpg';

	const relatedServices = (caseStudy.serviceSlugs ?? [])
		.map((slug) => services.find((service) => service.slug === slug))
		.filter((service): service is (typeof services)[number] => Boolean(service));

	return {
		caseStudy,
		ogImage,
		relatedServices
	};
};
